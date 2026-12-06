"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Portrait from "./Portrait";
import TypedName from "./TypedName";
import { ArrowIcon, DownloadIcon } from "./icons";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const roleWords = profile.title.split(" ");

  return (
    <section className="relative mx-auto grid min-h-[calc(100dvh-150px)] max-w-shell items-center gap-12 px-5 pb-6 pt-10 md:px-8 md:pt-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8 lg:pb-10">
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-7 flex flex-wrap items-center gap-3"
        >
          {profile.available && (
            <span className="glass-silver inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium text-ink">
              <span className="relative flex h-2 w-2">
                <span className="ping-soft absolute inset-0 rounded-full bg-emerald-500" />
                <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to work
            </span>
          )}
          <span className="font-mono text-[11px] text-chrome">{profile.location}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-3 font-mono text-xs text-chrome"
        >
          <span className="text-silver/50">~/portfolio</span> $ whoami
        </motion.p>

        <TypedName />

        <p className="mt-6 font-display text-[1.65rem] italic leading-tight text-silver md:text-3xl">
          {roleWords.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: reduce ? 0 : 1.05 + i * 0.09, ease }}
              className="mr-[0.28em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: reduce ? 0 : 1.5, ease }}
          className="mt-4 max-w-[30rem] text-[1.05rem] leading-relaxed text-silver/70"
        >
          {profile.line}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: reduce ? 0 : 1.65, ease }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Link href="/projects" className="btn btn-primary">
            View work
            <ArrowIcon />
          </Link>
          <a href={profile.cvUrl} download className="btn btn-ghost">
            <DownloadIcon />
            Download CV
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: reduce ? 0 : 1.85 }}
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-chrome"
        >
          <li>Next.js + TypeScript</li>
          <li>LLM pipelines</li>
          <li>PostgreSQL</li>
          <li>Vercel</li>
        </motion.ul>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative lg:pl-6"
      >
        <Portrait />
      </motion.div>
    </section>
  );
}
