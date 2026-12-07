"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * A word inside a mask. The observer watches the mask (the visible element),
 * because a child translated outside its overflow-hidden parent never counts
 * as intersecting.
 */
function HeadingWord({
  word,
  delay,
  last,
  reduce,
}: {
  word: string;
  delay: number;
  last: boolean;
  reduce: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const hidden = reduce ? { opacity: 0 } : { y: "108%", opacity: 0 };
  const shown = reduce ? { opacity: 1 } : { y: "0%", opacity: 1 };

  return (
    <span ref={ref} aria-hidden className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={hidden}
        animate={inView ? shown : hidden}
        transition={{ duration: reduce ? 0.5 : 0.7, delay: reduce ? 0 : delay, ease }}
        className="inline-block"
      >
        {word}
        {last ? "" : "\u00A0"}
      </motion.span>
    </span>
  );
}

/** Heading that reveals word by word on scroll (once). */
export function RevealHeading({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion() ?? false;
  const words = text.split(" ");

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <HeadingWord
          key={`${word}-${i}`}
          word={word}
          delay={delay + i * 0.06}
          last={i === words.length - 1}
          reduce={reduce}
        />
      ))}
    </Tag>
  );
}

/** Paragraph or block that fades up 14px once. */
export function RevealText({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "li";
}) {
  const reduce = useReducedMotion();
  const MotionTag = Tag === "p" ? motion.p : Tag === "li" ? motion.li : motion.div;
  return (
    <MotionTag
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/** Mono eyebrow that fades in while its tracking settles. */
export function RevealLabel({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.p
      initial={reduce ? { opacity: 0 } : { opacity: 0, letterSpacing: "0.4em" }}
      whileInView={{ opacity: 1, letterSpacing: "0.14em" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: reduce ? 0.4 : 0.9, delay, ease }}
      className={`label ${className}`}
    >
      {children}
    </motion.p>
  );
}
