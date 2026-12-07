"use client";

import { motion, useReducedMotion } from "framer-motion";

const WORDS = ["Muhammad", "Abdullah"];
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Letters rise one by one, a neon sweep crosses the finished name, and a thin
 * neon underline draws in beneath it. Each letter lifts and glows on hover.
 */
export default function NameReveal() {
  const reduce = useReducedMotion();

  let order = 0;

  return (
    <div>
      <h1
        aria-label="Muhammad Abdullah"
        className="relative inline-block font-display text-[clamp(2rem,1.2rem+3.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white"
      >
        <span className="relative z-10 block">
          {WORDS.map((word, w) => (
            <span key={word} className="inline-block whitespace-nowrap">
              {word.split("").map((char, i) => {
                const index = order++;
                return (
                  <motion.span
                    key={`${char}-${i}`}
                    aria-hidden
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: "0.6em", rotateX: -70 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{
                      duration: reduce ? 0.5 : 0.55,
                      delay: reduce ? 0.05 + index * 0.012 : 0.1 + index * 0.035,
                      ease,
                    }}
                    className="name-letter [transform-origin:50%_100%]"
                  >
                    {char}
                  </motion.span>
                );
              })}
              {w < WORDS.length - 1 && <span className="inline-block w-[0.26em]" />}
            </span>
          ))}
        </span>

        {/* Only the moving band is painted, so the letters behind stay crisp. */}
        <span aria-hidden className="pointer-events-none absolute inset-0 z-20 block select-none">
          <span className="name-sheen block">
            {WORDS.map((word, w) => (
              <span key={word} className="inline-block whitespace-nowrap">
                {word}
                {w < WORDS.length - 1 && <span className="inline-block w-[0.26em]" />}
              </span>
            ))}
          </span>
        </span>
      </h1>

      <div className="relative mt-3 h-px w-full max-w-[19rem]">
        <motion.span
          aria-hidden
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: reduce ? 0 : 0.8, delay: reduce ? 0 : 1.1, ease }}
          className="name-underline block h-px w-full origin-left"
        />
        <span
          aria-hidden
          className="underline-dot absolute -right-0.5 -top-[3px] h-1.5 w-1.5 rounded-full bg-neon"
        />
      </div>
    </div>
  );
}
