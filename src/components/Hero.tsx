"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Portrait from "./Portrait";
import NameReveal from "./NameReveal";
import Magnetic from "./Magnetic";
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
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mb-7 flex flex-wrap items-center gap-3"
        >
          {profile.available && (
            <span className="card inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium text-pearl">
              <span className="relative flex h-2 w-2">
                <span className="ping-soft absolute inset-0 rounded-full bg-accent" />
                <span className="relative h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to work
            </span>
          )}
        </motion.div>

        <NameReveal />

        <p className="mt-6 max-w-lg font-display text-[clamp(1.25rem,2.6vw,1.7rem)] font-medium leading-snug tracking-[-0.02em] text-silver">
          {roleWords.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: reduce ? 0 : 0.55 + i * 0.07, ease }}
              className="mr-[0.28em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </p>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: reduce ? 0 : 0.8, ease }}
          className="mt-4 max-w-[32rem] text-[17px] leading-[1.65] text-silver"
        >
          {profile.line}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: reduce ? 0 : 0.9, ease }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <Link href="/projects" className="btn btn-primary">
              View work
              <ArrowIcon />
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={profile.cvUrl} download className="btn btn-ghost">
              <DownloadIcon />
              Download CV
            </a>
          </Magnetic>
        </motion.div>

        <motion.ul
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: reduce ? 0 : 1, ease }}
          className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-chrome"
        >
          <li>Next.js + TypeScript</li>
          <li>LLM pipelines</li>
          <li>PostgreSQL</li>
          <li>Vercel</li>
        </motion.ul>
      </div>

      <div className="relative lg:pl-6">
        <Portrait />
      </div>
    </section>
  );
}
