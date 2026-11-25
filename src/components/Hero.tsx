"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Portrait from "./Portrait";
import { ArrowIcon, DownloadIcon } from "./icons";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

function MaskWord({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
      <motion.span
        className="sheen inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const [first, last] = profile.name.split(" ");

  return (
    <section className="mx-auto grid min-h-[calc(100dvh-12rem)] max-w-6xl items-center gap-6 px-6 pt-2 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:px-10">
      <div className="order-2 md:order-1">
        {profile.available && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-mist bg-white px-4 py-1.5 text-sm text-slate"
          >
            <span className="relative flex h-2 w-2">
              <span className="ping-soft absolute inset-0 rounded-full bg-emerald-500" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to work
          </motion.p>
        )}

        <h1 className="font-display text-[3.4rem] font-medium leading-[0.98] tracking-tight sm:text-7xl md:text-[5.4rem]">
          <MaskWord delay={0.35}>{first}</MaskWord>
          <br />
          <MaskWord delay={0.5}>{last}</MaskWord>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8, ease }}
          className="mt-6 font-display text-2xl italic text-gold-deep md:text-3xl"
        >
          {profile.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8, ease }}
          className="mt-4 max-w-md text-lg leading-relaxed text-slate"
        >
          {profile.line}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-white transition hover:bg-[#1b2d57]"
          >
            View projects
            <ArrowIcon />
          </Link>
          <a
            href={profile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 text-ink transition hover:border-gold"
          >
            <DownloadIcon />
            Download CV
          </a>
        </motion.div>
      </div>

      <div className="order-1 md:order-2">
        <Portrait />
      </div>
    </section>
  );
}
