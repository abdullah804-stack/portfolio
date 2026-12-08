"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckIcon, CopyIcon, DownloadIcon, RefreshIcon, SendIcon, StopIcon } from "./icons";
import MeAvatar from "./MeAvatar";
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
          className="typing-dot h-1.5 w-1.5 rounded-full bg-neon"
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
            <strong key={i} className="font-medium text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={i} className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[13px] text-neon-soft">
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
            <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-neon" />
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

/** Word-by-word headline with a neon light passing over it. */
function AskAnything({ reduce }: { reduce: boolean }) {
  const words = "Ask me anything".split(" ");
  return (
    <h1 className="relative inline-block font-display text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white">
      <span className="sr-only">Ask me anything</span>
      <span aria-hidden className="relative z-10">
        {words.map((word, i) => (
          <span key={word} className="inline-block overflow-hidden align-bottom">
            <motion.span
              initial={reduce ? { opacity: 0 } : { y: "110%", opacity: 0 }}
              animate={{ opacity: 1, y: "0%" }}
              transition={{ duration: reduce ? 0.5 : 0.7, delay: 0.15 + i * 0.07, ease }}
              className="inline-block"
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </span>
      <span aria-hidden className="name-sheen pointer-events-none absolute inset-0 z-20 block select-none">
        Ask me anything
      </span>
    </h1>
  );
}

export default function ChatPanel({
  className = "",
  mode = "widget",
}: {
  className?: string;
  mode?: "page" | "widget";
}) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const reduce = !!useReducedMotion();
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
        setError(detail || "I couldn't reach the server just now. Try again, or email me.");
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
        setError("I came back empty. Try again, or email me and I'll answer directly.");
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setMessages(history);
      setError(`I couldn't reach the server just now. Check your connection, then try again.`);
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
  const started = messages.length > 0;
  const page = mode === "page";

  const form = (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send(input);
      }}
      className={
        page
          ? "relative mx-auto w-full max-w-3xl px-4"
          : "border-t border-white/10 p-3"
      }
    >
      <div className="glass glass-dark flex items-end gap-2 rounded-full px-2 py-1.5 focus-within:border-neon/60 focus-within:shadow-neon">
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
          placeholder="Ask me about my projects, skills or availability"
          aria-label="Your question"
          className="max-h-32 min-w-0 flex-1 resize-none bg-transparent px-3 py-2.5 text-[16px] leading-relaxed text-white outline-none placeholder:text-chrome md:text-[15px]"
        />
        {busy ? (
          <button
            type="button"
            onClick={() => abortRef.current?.abort()}
            aria-label="Stop replying"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-neon/60 hover:text-neon-soft"
          >
            <StopIcon />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neon text-ink transition-colors hover:bg-neon-soft disabled:opacity-40"
          >
            <SendIcon />
          </button>
        )}
      </div>
      <p className="mt-2 text-center font-mono text-[12px] text-chrome">
        AI version of me · enter to send
      </p>
    </form>
  );

  return (
    <div className={page ? "flex h-full min-h-0 flex-col" : `flex min-h-0 flex-col ${className}`}>
      {/* Slim bar once the conversation starts */}
      <AnimatePresence>
        {page && started && (
          <motion.header
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="z-30 shrink-0 border-b border-white/10 bg-ink/70 backdrop-blur-xl"
          >
            <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-5 py-3">
              <MeAvatar size={34} />
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-white">Ask me anything</p>
                <p className="flex items-center gap-1.5 font-mono text-[12px] text-chrome">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="ping-soft absolute inset-0 rounded-full bg-neon" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-neon" />
                  </span>
                  online
                </p>
              </div>
              <a
                href={profile.cvUrl}
                download
                className="link-neon ml-auto inline-flex items-center gap-1.5 font-mono text-[12px] text-silver"
              >
                <DownloadIcon className="h-3.5 w-3.5" /> CV
              </a>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div
          className={
            page
              ? "mx-auto w-full max-w-3xl px-5 pb-10 pt-4"
              : "space-y-5 px-4 py-5 sm:px-5 sm:py-6"
          }
          aria-live="polite"
        >
          {!started && (
            <div
              className={
                page
                  ? "flex min-h-[calc(100dvh-15rem)] flex-col items-center justify-center text-center"
                  : "flex flex-col items-start"
              }
            >
              {page && (
                <div className="relative mb-5 lg:hidden">
                  <span
                    aria-hidden
                    className="absolute -inset-4 rounded-full bg-neon/20 blur-2xl"
                  />
                  <span className="relative block h-28 w-28 overflow-hidden rounded-full border border-white/25 bg-[radial-gradient(circle_at_50%_18%,rgba(45,156,255,0.28),rgba(5,6,8,0.96)_72%)] shadow-glass">
                    <Image
                      src="/me.png"
                      alt="Muhammad Abdullah"
                      fill
                      priority
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span
                    aria-hidden
                    className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-2 border-ink bg-neon"
                  />
                </div>
              )}

              {!page && (
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease }}
                  className="relative"
                >
                  <span aria-hidden className="absolute -inset-3 rounded-full bg-neon/20 blur-2xl" />
                  <span
                    aria-hidden
                    className="ping-soft absolute inset-0 rounded-full border border-neon/60"
                  />
                  <MeAvatar size={64} className="relative" />
                </motion.div>
              )}

              <div className={page ? "" : "mt-6"}>
                <AskAnything reduce={reduce} />
              </div>

              <p className={`mt-4 max-w-md text-[15px] leading-relaxed text-silver ${page ? "mx-auto" : "text-left"}`}>
                I&apos;m Abdullah. Ask about my projects, skills, stack or availability, and I&apos;ll
                answer here.
              </p>
              <p className="mt-3 font-mono text-[12px] text-chrome">
                AI version of me · answers come from my CV and projects
              </p>

              <div className={`mt-7 flex flex-wrap gap-2 ${page ? "justify-center" : ""}`}>
                {chips.map((c, i) => (
                  <motion.button
                    key={c}
                    type="button"
                    onClick={() => send(c)}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.35 + i * 0.06, ease }}
                    className="glass neon-hover rounded-full px-4 py-2.5 text-left text-[13px] leading-snug text-silver hover:text-white"
                  >
                    {c}
                  </motion.button>
                ))}
              </div>

              <a
                href={profile.cvUrl}
                download
                className="link-neon mt-6 inline-flex items-center gap-2 font-mono text-[12px] text-chrome"
              >
                <DownloadIcon className="h-3.5 w-3.5" /> Download CV
              </a>
            </div>
          )}

          {started && (
            <div className="space-y-6 pt-6">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <motion.div
                    key={m.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="flex justify-end"
                  >
                    <div className="max-w-[86%] whitespace-pre-wrap rounded-2xl rounded-br-md border border-neon/25 bg-white/10 px-4 py-3 text-[15px] leading-relaxed text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-md">
                      {m.content}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={m.id}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="group/msg flex items-start gap-3"
                  >
                    <MeAvatar size={32} online={false} className="mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <p className="mb-1.5 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-chrome">
                        Abdullah
                        {busy && i === messages.length - 1 && !waiting && (
                          <span className="h-1 w-1 animate-pulse rounded-full bg-neon" />
                        )}
                      </p>
                      <div className="glass rounded-2xl rounded-tl-md px-4 py-3 text-silver">
                        {m.content ? (
                          <>
                            <Rich text={m.content} />
                            {busy && i === messages.length - 1 && (
                              <span
                                aria-hidden
                                className="type-caret ml-0.5 inline-block h-4 w-[2px] translate-y-[3px] bg-neon"
                              />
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
                          className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[12px] text-chrome opacity-100 transition-colors hover:text-neon-soft focus-visible:opacity-100 md:opacity-0 md:group-hover/msg:opacity-100"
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
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease }}
                  className="rounded-2xl border border-rose-400/25 bg-rose-400/[0.06] p-4"
                >
                  <p className="text-[13.5px] leading-relaxed text-silver">{error}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {lastUser && (
                      <button
                        type="button"
                        onClick={() => send("", { retry: true })}
                        className="glass-soft inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[12px] text-silver transition-colors hover:border-neon/60 hover:text-neon-soft"
                      >
                        <RefreshIcon className="h-3 w-3" />
                        try again
                      </button>
                    )}
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[12px] text-chrome transition-colors hover:border-neon/50 hover:text-neon-soft"
                    >
                      email me instead
                    </a>
                  </div>
                </motion.div>
              )}

              <div ref={endRef} />
            </div>
          )}

          {!started && error && (
            <div className="mt-6 rounded-2xl border border-rose-400/25 bg-rose-400/[0.06] p-4 text-[13.5px] text-silver">
              {error}
            </div>
          )}
        </div>
      </div>

      {page ? (
        <div className="shrink-0 border-t border-white/10 bg-ink/70 pb-[104px] backdrop-blur-xl">
          <div className="pt-3">{form}</div>
        </div>
      ) : (
        form
      )}
    </div>
  );
}
