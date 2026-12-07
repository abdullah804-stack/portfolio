import { buildSystemPrompt } from "@/lib/knowledge";
import { profile } from "@/data/profile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

type Msg = { role: "user" | "assistant"; content: string };

/**
 * Groq retires model ids regularly, so a dead id must never take the chat down.
 * GROQ_MODEL stays supported (comma-separated list allowed); whatever is set is
 * tried first, then these current production models.
 */
const DEFAULT_MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

const FALLBACK = `I couldn't reach my server just now. Try again in a moment, or email me at ${profile.email}.`;

function models() {
  const configured = (process.env.GROQ_MODEL ?? "")
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  return Array.from(new Set([...configured, ...DEFAULT_MODELS]));
}

// Simple in-memory limiter: 12 requests per minute per IP.
// For production across many serverless instances, swap in Upstash Redis.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 12;
}

async function runModel(
  model: string,
  key: string,
  messages: Msg[],
  controller: ReadableStreamDefaultController<Uint8Array>,
  encoder: TextEncoder
) {
  const body: Record<string, unknown> = {
    model,
    stream: true,
    temperature: 0.3,
    max_tokens: 900,
    messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
  };

  // Reasoning models spend tokens thinking; low effort keeps answers quick.
  if (model.includes("gpt-oss")) body.reasoning_effort = "low";

  const upstream = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(25_000),
  });

  if (!upstream.ok || !upstream.body) return { usable: false, produced: false };

  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";
  let produced = false;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith("data:")) continue;
        const data = t.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        try {
          const delta = JSON.parse(data).choices?.[0]?.delta?.content;
          if (delta) {
            produced = true;
            controller.enqueue(encoder.encode(delta));
          }
        } catch {
          /* ignore partial JSON */
        }
      }
    }
  } catch {
    // A dropped stream still counts if it delivered text.
    return { usable: produced, produced };
  }

  return { usable: produced, produced };
}

export async function POST(req: Request) {
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return new Response(
      `My assistant isn't configured on this deployment yet. Add GROQ_API_KEY, or email me at ${profile.email}.`,
      { status: 503 }
    );
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return new Response("You're sending messages quickly. Give me a moment and try again.", {
      status: 429,
    });
  }

  let body: { messages?: Msg[] };
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid request.", { status: 400 });
  }

  const messages = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 800) }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return new Response("Ask me a question to get started.", { status: 400 });
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let answered = false;

      for (const model of models()) {
        try {
          const result = await runModel(model, key, messages, controller, encoder);
          if (result.produced) {
            answered = true;
            break;
          }
        } catch {
          /* try the next model */
        }
      }

      if (!answered) controller.enqueue(encoder.encode(FALLBACK));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "X-Accel-Buffering": "no",
    },
  });
}
