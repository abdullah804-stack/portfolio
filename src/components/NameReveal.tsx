"use client";

import { motion, useReducedMotion } from "framer-motion";

const LINES = ["Muhammad", "Abdullah"];

/** Each line sits in a mask and slides up; the second follows 0.12s later. */
export default function NameReveal() {
  const reduce = useReducedMotion();

  return (
    <h1
      aria-label={LINES.join(" ")}
      className="font-display text-[clamp(3rem,11vw,8rem)] font-bold leading-[0.92] tracking-[-0.04em] text-pearl"
    >
      {LINES.map((line, i) => (
        <span key={line} aria-hidden className="block overflow-hidden pb-[0.06em]">
          <motion.span
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="block"
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
