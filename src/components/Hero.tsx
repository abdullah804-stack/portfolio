"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Portrait from "./Portrait";
import NameReveal from "./NameReveal";
import RoleTypewriter from "./RoleTypewriter";
import { ArrowIcon, DownloadIcon } from "./icons";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

const words = profile.line.split(" ");
const half = Math.ceil(words.length / 2);
const lines = [words.slice(0, half).join(" "), words.slice(half).join(" ")];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative mx-auto grid max-w-shell items-center gap-10 px-5 pb-8 pt-8 md:px-8 md:pt-10 lg:min-h-[calc(100dvh-170px)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
      <div className="relative">
        {profile.available && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[13px] font-medium text-white">
              <span className="relative flex h-2 w-2">
                <span className="ping-soft absolute inset-0 rounded-full bg-neon" />
                <span className="relative h-2 w-2 rounded-full bg-neon" />
              </span>
              Open to work
            </span>
          </motion.div>
        )}

        <div className="mt-6">
          <NameReveal />
        </div>

        <div className="mt-4 min-h-[1.7rem]">
          <RoleTypewriter />
        </div>

        <p className="mt-4 max-w-[30rem] text-[16px] leading-[1.65] text-silver md:text-[17px]">
          <span className="sr-only">{profile.line}</span>
          <span aria-hidden>
            {lines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={reduce ? { opacity: 0 } : { y: "110%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: reduce ? 0.5 : 0.7, delay: 1 + i * 0.09, ease }}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </span>
        </p>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2, ease }}
          className="mt-7 flex flex-wrap items-center gap-3"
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
          transition={{ duration: 0.6, delay: 1.35, ease }}
          className="label mt-8 flex flex-wrap gap-x-5 gap-y-2"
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
