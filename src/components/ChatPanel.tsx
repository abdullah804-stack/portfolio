"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckIcon, CopyIcon, RefreshIcon, SendIcon, StopIcon } from "./icons";
import { profile } from "@/data/profile";

type Msg = { id: string; role: "user" | "assistant"; content: string };

const ease = [0.22, 1, 0.36, 1] as const;

const chips = [
  "What's your strongest project?",
  "Do you know RAG?",
  "Which stack do you use?",
  "Are you available for work?",
];

const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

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

function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-medium text-pearl">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[13px] text-silver">
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** Small markdown subset: paragraphs, hyphen/numbered lists and bold. */
function Rich({ text }: { text: string }) {
  const nodes: React.ReactNode[] = [];
  let list: string[] = [];

  const flush = (key: number) => {
    if (!list.length) return;
    const items = list;
    list = [];
    nodes.push(
      <ul key={`ul-${key}`} className="my-2 space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
            <span>
              <Inline text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  };

  text.split("\n").forEach((line, i) => {
    const t = line.trim();
    if (/^([-*•]|\d+\.)\s+/.test(t)) {
      list.push(t.replace(/^([-*•]|\d+\.)\s+/, ""));
      return;
    }
    flush(i);
    if (t) {
      nodes.push(
        <p key={`p-${i}`} className="my-1.5 first:mt-0 last:mb-0">
          <Inline text={t} />
        </p>
      );
    }
  });
  flush(9999);

  return <div className="text-[15px] leading-relaxed">{nodes}</div>;
}

export default function ChatPanel({ className = "" }: { className?: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const reduce = useReducedMotion();
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "end" });
  }, [messages, error, reduce]);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [input]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string, opts?: { retry?: boolean }) {
    const q = text.trim();
    if (busy) return;
    if (!opts?.retry && !q) return;

    const history: Msg[] = opts?.retry ? messages : [...messages, { id: uid(), role: "user", content: q }];
    if (!history.length || history[history.length - 1].role !== "user") return;

    const botId = uid();
    setMessages([...history, { id: botId, role: "assistant", content: "" }]);
    setInput("");
    setError(null);
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map(({ role, content }) => ({ role, content })),
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const detail = await res.text();
        setMessages(history);
        setError(detail || "The assistant is unavailable right now. Try again in a moment.");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...history, { id: botId, role: "assistant", content: acc }]);
      }

      if (!acc.trim()) {
        setMessages(history);
        setError("The assistant returned an empty reply. Try again, or email Abdullah.");
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setMessages(history);
      setError(`I couldn't reach the assistant. Check your connection, then try again.`);
    } finally {
      abortRef.current = null;
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  async function copy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      /* clipboard blocked; no-op */
    }
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const last = messages[messages.length - 1];
  const waiting = busy && last?.role === "assistant" && !last.content;

  return (
    <div className={`flex min-h-0 flex-col ${className}`}>
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-5 sm:px-5 sm:py-6" aria-live="polite">
        {messages.length === 0 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-col items-start"
          >
            <div className="relative">
              <span aria-hidden className="absolute -inset-2 rounded-full bg-accent/20 blur-xl" />
              <Image
                src="/bot.svg"
                alt="Abdullah's AI assistant"
                width={76}
                height={76}
                priority
                className="relative h-[76px] w-[76px] rounded-full ring-1 ring-white/15"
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

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-chrome/70">
              try one
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {chips.map((c, i) => (
                <motion.button
                  key={c}
                  type="button"
                  onClick={() => send(c)}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 + i * 0.07, ease }}
                  className="glass-soft rounded-full px-4 py-2.5 text-left text-[13px] leading-snug text-silver transition duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-pearl"
                >
                  {c}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <motion.div
              key={m.id}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease }}
              className="flex justify-end"
            >
              <div className="max-w-[86%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-pearl px-4 py-3 text-[15px] leading-relaxed text-ink shadow-[0_18px_40px_-30px_rgba(255,255,255,0.8)]">
                {m.content}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={m.id}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="group/msg flex items-start gap-3"
            >
              <Image
                src="/bot.svg"
                alt=""
                width={30}
                height={30}
                className="mt-0.5 h-[30px] w-[30px] shrink-0 rounded-full ring-1 ring-white/15"
              />
              <div className="min-w-0 flex-1">
                <p className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-chrome">
                  Assistant
                  {busy && i === messages.length - 1 && !waiting && (
                    <span className="h-1 w-1 animate-pulse rounded-full bg-accent" />
                  )}
                </p>
                <div className="rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.05] px-4 py-3 text-silver/90">
                  {m.content ? (
                    <>
                      <Rich text={m.content} />
                      {busy && i === messages.length - 1 && (
                        <span aria-hidden className="caret ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] bg-accent" />
                      )}
                    </>
                  ) : waiting ? (
                    <Dots />
                  ) : null}
                </div>
                {m.content && !busy && (
                  <button
                    type="button"
                    onClick={() => copy(m.id, m.content)}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[10px] text-chrome/70 opacity-0 transition hover:text-pearl focus-visible:opacity-100 group-hover/msg:opacity-100"
                    aria-label="Copy answer"
                  >
                    {copied === m.id ? <CheckIcon className="h-3 w-3" /> : <CopyIcon className="h-3 w-3" />}
                    {copied === m.id ? "copied" : "copy"}
                  </button>
                )}
              </div>
            </motion.div>
          )
        )}

        {error && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
            className="rounded-2xl border border-rose-400/25 bg-rose-400/[0.06] p-4"
          >
            <p className="text-[13.5px] leading-relaxed text-silver/85">{error}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {lastUser && (
                <button
                  type="button"
                  onClick={() => send("", { retry: true })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-silver transition hover:border-accent/50 hover:text-pearl"
                >
                  <RefreshIcon className="h-3 w-3" />
                  try again
                </button>
              )}
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-chrome transition hover:border-white/30 hover:text-pearl"
              >
                email instead
              </a>
            </div>
          </motion.div>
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
        <div className="flex items-end gap-2 rounded-[22px] border border-white/10 bg-black/45 px-2 py-1.5 transition focus-within:border-accent/40 focus-within:bg-black/60 focus-within:shadow-[0_0_0_3px_rgba(91,140,255,0.08)]">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            maxLength={400}
            placeholder="Ask about skills, projects or availability"
            aria-label="Your question"
            className="max-h-32 min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 text-[15px] leading-relaxed text-pearl outline-none placeholder:text-chrome/70"
          />
          {busy ? (
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
              aria-label="Stop replying"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-silver transition duration-300 hover:border-white/40 hover:text-pearl"
            >
              <StopIcon />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pearl text-ink transition duration-300 hover:bg-white disabled:opacity-35"
            >
              <SendIcon />
            </button>
          )}
        </div>
        <p className="mt-2 text-center font-mono text-[10px] text-chrome/70">
          grounded in his CV and projects · enter to send
        </p>
      </form>
    </div>
  );
}
