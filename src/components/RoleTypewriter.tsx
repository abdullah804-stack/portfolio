"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const PHRASES = [
  profile.title,
  "LLM & RAG engineer",
  "Multi-agent systems builder",
  "Next.js + TypeScript",
];

const TYPE_MS = 45;
const HOLD_MS = 2200;
const ERASE_MS = 22;

/** Types each phrase, holds it, erases it, then moves on. The accessible copy is static. */
export default function RoleTypewriter() {
  const [text, setText] = useState("");
  const [phrase, setPhrase] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    const full = PHRASES[phrase % PHRASES.length];

    if (!erasing && text === full) {
      const hold = setTimeout(() => setErasing(true), HOLD_MS);
      return () => clearTimeout(hold);
    }

    if (erasing && text === "") {
      setErasing(false);
      setPhrase((p) => (p + 1) % PHRASES.length);
      return;
    }

    const timer = setTimeout(
      () => {
        setText(erasing ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
      },
      erasing ? ERASE_MS : TYPE_MS
    );
    return () => clearTimeout(timer);
  }, [text, erasing, phrase]);

  return (
    <p className="font-display text-[clamp(1rem,0.9rem+0.75vw,1.3rem)] font-medium leading-snug text-silver">
      <span className="sr-only">{profile.title}</span>
      <span aria-hidden>
        {text}
        <span className="type-caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.16em] bg-neon align-baseline" />
      </span>
    </p>
  );
}
