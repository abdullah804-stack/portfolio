"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const LINES = ["Muhammad", "Abdullah"];
const TOTAL = LINES.join("").length;

/**
 * Types the name one character at a time, pauses between the two lines, then
 * lets a silver highlight travel across the finished name.
 */
export default function TypedName() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(TOTAL);
      return;
    }
    let typed = 0;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      typed += 1;
      setCount(typed);
      if (typed < TOTAL) {
        const jitter = 18 + Math.random() * 26;
        const pause = typed === LINES[0].length ? 620 : 82 + jitter;
        timer = setTimeout(tick, pause);
      }
    };

    timer = setTimeout(tick, 420);
    return () => clearTimeout(timer);
  }, [reduce]);

  const done = count >= TOTAL;
  const activeLine = done ? LINES.length - 1 : count >= LINES[0].length ? 1 : 0;

  let offset = 0;

  return (
    <h1
      aria-label={LINES.join(" ")}
      className={`font-mono text-[clamp(2.1rem,7.4vw,4.35rem)] font-medium leading-[1.05] tracking-[-0.05em] ${
        done ? "text-shimmer" : "text-pearl"
      }`}
    >
      {LINES.map((line, i) => {
        const start = offset;
        offset += line.length;
        const shown = Math.max(0, Math.min(line.length, count - start));
        return (
          <span key={line} className="block whitespace-nowrap">
            <span aria-hidden>{line.slice(0, shown)}</span>
            {i === activeLine && (
              <span
                aria-hidden
                className={`caret ml-[0.08em] inline-block h-[0.82em] w-[0.42ch] translate-y-[0.03em] rounded-[1px] bg-silver align-baseline ${
                  done ? "caret-fade" : ""
                }`}
              />
            )}
            <span aria-hidden className="text-transparent">
              {line.slice(shown)}
            </span>
          </span>
        );
      })}
    </h1>
  );
}
