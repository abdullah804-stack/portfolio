"use client";

import Image from "next/image";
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

function Dots() {
  return (
    <span className="flex items-center gap-1.5 py-1" aria-label="Replying">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="typing-dot h-1.5 w-1.5 rounded-full bg-silver/80"
          style={{ animationDelay: `${i * 0.16}s` }}
        />
      ))}
    </span>
  );
}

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

  const last = messages[messages.length - 1];
  const waiting = busy && last?.role === "assistant" && !last.content;

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-4 py-5 sm:px-5 sm:py-6" aria-live="polite">
        {messages.length === 0 ? (
          <div className="flex flex-col items-start">
            <div className="relative">
              <Image
                src="/bot.svg"
                alt="Abdullah's AI assistant"
                width={76}
                height={76}
                priority
                className="h-[76px] w-[76px] rounded-full ring-1 ring-white/15"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-ink bg-emerald-400" />
            </div>

            <h3 className="mt-5 font-display text-[2.1rem] leading-[0.98] text-pearl">
              Ask anything
              <br />
              <span className="italic text-silver">about Abdullah.</span>
            </h3>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-silver/60">
              Skills, projects, stack, education. Answers come from his CV and portfolio only.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={() => send(c)}
                  className="glass-soft rounded-full px-4 py-2.5 text-left text-[13px] leading-snug text-silver transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:text-pearl"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((m, i) =>
            m.role === "user" ? (
              <div key={i} className="flex justify-end">
                <div className="max-w-[86%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-pearl px-4 py-3 text-[15px] leading-relaxed text-ink shadow-[0_18px_40px_-30px_rgba(255,255,255,0.8)]">
                  {m.content}
                </div>
              </div>
            ) : (
              <div key={i} className="flex items-start gap-3">
                <Image
                  src="/bot.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="mt-0.5 h-8 w-8 shrink-0 rounded-full ring-1 ring-white/15"
                />
                <div className="min-w-0">
                  <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-chrome">
                    Assistant
                  </p>
                  <div className="whitespace-pre-wrap rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.05] px-4 py-3 text-[15px] leading-relaxed text-silver/90">
                    {m.content || (i === messages.length - 1 && waiting ? <Dots /> : null)}
                  </div>
                </div>
              </div>
            )
          )
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="border-t border-white/[0.08] bg-white/[0.03] p-3"
      >
        <div className="flex items-center gap-2 rounded-[22px] border border-white/10 bg-black/45 px-2 py-1.5 transition focus-within:border-white/35 focus-within:bg-black/60">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={400}
            placeholder="Ask about skills, projects or availability"
            aria-label="Your question"
            className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-[15px] text-pearl outline-none placeholder:text-chrome/70"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pearl text-ink transition duration-300 hover:bg-white disabled:opacity-35"
          >
            <SendIcon />
          </button>
        </div>
        <p className="mt-2 text-center font-mono text-[10px] text-chrome/70">
          grounded in his CV and projects
        </p>
      </form>
    </div>
  );
}
