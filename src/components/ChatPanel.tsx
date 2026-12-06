"use client";

import { useEffect, useRef, useState } from "react";
import { SendIcon } from "./icons";
import { profile } from "@/data/profile";

type Msg = { role: "user" | "assistant"; content: string };

const chips = [
  "What's your strongest project?",
  "Do you know RAG?",
  "Which stack do you use?",
  "Are you available for work?",
];

export default function ChatPanel({ className = "" }: { className?: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });

      if (!res.ok || !res.body) {
        const err = await res.text();
        setMessages([...next, { role: "assistant", content: err || "Something went wrong. Try again." }]);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: acc }]);
      }
    } catch {
      setMessages([
        ...next,
        { role: "assistant", content: `I couldn't connect. You can email ${profile.email} instead.` },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-6" aria-live="polite">
        {messages.length === 0 ? (
          <div>
            <p className="font-display text-3xl leading-tight text-pearl">Ask anything about Abdullah.</p>
            <p className="mt-2 text-silver/60">
              Skills, projects, stack, education. Answers come from his CV and portfolio only.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={() => send(c)}
                  className="glass-soft rounded-full px-4 py-2.5 text-left text-sm text-silver transition hover:border-white/25 hover:text-pearl"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <p
                className={`max-w-[86%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                  m.role === "user"
                    ? "bg-pearl text-ink"
                    : "border border-white/10 bg-white/[0.05] text-silver"
                }`}
              >
                {m.content || <span className="text-chrome">Thinking…</span>}
              </p>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-center gap-2 border-t border-white/[0.08] bg-white/[0.03] p-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={400}
          placeholder="Ask about skills, projects or availability"
          aria-label="Your question"
          className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/40 px-5 py-3 text-base text-pearl outline-none transition placeholder:text-chrome/70 focus:border-white/35"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label="Send"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pearl text-ink transition hover:bg-white disabled:opacity-40"
        >
          <SendIcon />
        </button>
      </form>
    </div>
  );
}
