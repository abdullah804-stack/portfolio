"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { PauseIcon, PlayIcon } from "./icons";
import { profile } from "@/data/profile";

/** One full turn of the card, including the dwell on the front. */
const CYCLE = 16000;

const TAGS = [
  { label: "Next.js", className: "left-[-12%] top-[16%]", delay: 0.95 },
  { label: "LLM pipelines", className: "right-[-14%] top-[42%]", delay: 1.1 },
  { label: "PostgreSQL", className: "left-[-8%] bottom-[22%]", delay: 1.25 },
];

const SPARKLES = [
  { left: "6%", top: "12%", size: 5, delay: "0s", neon: false },
  { left: "88%", top: "8%", size: 4, delay: "0.8s", neon: true },
  { left: "94%", top: "38%", size: 3, delay: "1.9s", neon: false },
  { left: "2%", top: "46%", size: 4, delay: "2.7s", neon: true },
  { left: "12%", top: "72%", size: 3, delay: "1.2s", neon: false },
  { left: "84%", top: "68%", size: 5, delay: "3.4s", neon: true },
  { left: "50%", top: "2%", size: 3, delay: "2.2s", neon: true },
  { left: "30%", top: "90%", size: 4, delay: "0.4s", neon: true },
  { left: "70%", top: "94%", size: 3, delay: "3s", neon: false },
  { left: "96%", top: "82%", size: 3, delay: "4.1s", neon: true },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

/** Front faces the viewer for 55% of the cycle, then swings to the back and holds. */
function angleFor(phase: number) {
  const p = ((phase % 1) + 1) % 1;
  if (p < 0.55) return 10 * Math.sin((p / 0.55) * Math.PI * 2);
  if (p < 0.7) return smooth((p - 0.55) / 0.15) * 180;
  if (p < 0.85) return 180 - 3 * Math.sin(((p - 0.7) / 0.15) * Math.PI * 2);
  return 180 + smooth((p - 0.85) / 0.15) * 180;
}

/** Rough inverse of angleFor, used to resume smoothly after a pause. */
function phaseFor(angle: number) {
  let best = 0;
  let bestGap = Infinity;
  for (let i = 0; i < 400; i++) {
    const p = i / 400;
    const gap = Math.abs(angleFor(p) - angle);
    if (gap < bestGap) {
      bestGap = gap;
      best = p;
    }
  }
  return best;
}

export default function Portrait() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(true);
  const [entered, setEntered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const rotateY = useMotionValue(0);
  const glareX = useTransform(rotateY, (v) => `${(((v % 360) / 360) * 340 - 170).toFixed(1)}px`);

  const angle = useRef(0);
  const clock = useRef(0);
  const wasStopped = useRef(true);

  const skills = profile.skills;
  const total = skills.reduce((n, g) => n + g.items.length, 0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.15,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || !entered) return;
    const dt = Math.min(delta, 64);
    const stopped = hovered || paused || !inView;

    if (stopped) {
      const target = Math.round(angle.current / 360) * 360;
      angle.current += (target - angle.current) * Math.min(1, dt / 160);
      wasStopped.current = true;
    } else {
      if (wasStopped.current) {
        clock.current = phaseFor(angle.current) * CYCLE;
        wasStopped.current = false;
      }
      clock.current += dt;
      angle.current = angleFor((clock.current % CYCLE) / CYCLE);
    }
    rotateY.set(angle.current);
  });

  return (
    <div
      ref={wrap}
      className={`relative mx-auto w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[340px] ${
        paused ? "paused" : ""
      }`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="glow-breathe pointer-events-none absolute -inset-20 -z-20 rounded-full bg-[radial-gradient(closest-side,rgba(45,156,255,0.22),transparent_72%)] blur-2xl"
      />

      {/* Rotating conic ring peeking around the card */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [perspective:1400px]">
        <div
          className="ring-spin absolute left-1/2 top-1/2 h-[calc(100%+3rem)] w-[calc(100%+3rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,rgba(255,255,255,0.55),rgba(45,156,255,0.7),rgba(255,255,255,0.06)_38%,rgba(255,255,255,0.4)_58%,rgba(45,156,255,0.5)_84%,rgba(255,255,255,0.55))] opacity-25 blur-[1px]"
          style={{
            maskImage: "radial-gradient(closest-side, transparent 82%, #000 88%)",
            WebkitMaskImage: "radial-gradient(closest-side, transparent 82%, #000 88%)",
          }}
        />
      </div>

      {/* Sparkles */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="sparkle absolute rounded-full"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
              background: s.neon ? "#7CC8FF" : "#FFFFFF",
              boxShadow: `0 0 10px ${s.neon ? "rgba(45,156,255,0.8)" : "rgba(255,255,255,0.7)"}`,
            }}
          />
        ))}
      </div>

      <div className="[perspective:1400px]">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -100, scale: 0.9 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          transition={{ duration: reduce ? 0.6 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => setEntered(true)}
          className="relative"
        >
          <motion.div
            className={`relative aspect-[4/5] w-full [transform-style:preserve-3d] ${
              reduce ? "card-sway" : ""
            }`}
            style={reduce ? undefined : { rotateY }}
          >
            {/* Front */}
            <div className="absolute inset-0 overflow-hidden rounded-[26px] border border-white/22 bg-[radial-gradient(120%_85%_at_50%_100%,rgba(45,156,255,0.3),rgba(5,6,8,0.98)_64%)] shadow-glass [backface-visibility:hidden]">
              <div className="absolute inset-0">
                <Image
                  src="/me.png"
                  alt="Muhammad Abdullah"
                  fill
                  priority
                  sizes="(min-width: 1024px) 340px, 300px"
                  className="object-contain object-bottom"
                />
              </div>

              <motion.div
                aria-hidden
                style={{ x: glareX }}
                className="pointer-events-none absolute inset-y-[-25%] left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-md"
              />
              <div
                aria-hidden
                className="flash-once pointer-events-none absolute inset-y-[-20%] left-0 w-1/2 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />

              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/20 bg-ink/70 px-4 py-3 backdrop-blur-md">
                <p className="font-display text-sm font-semibold leading-tight text-white">
                  Muhammad Abdullah
                </p>
                <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.14em] text-silver">
                  Full Stack AI Developer
                </p>
              </div>
            </div>

            {/* Back */}
            <div
              className="glass absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-hidden rounded-[26px] [backface-visibility:hidden]"
              style={{ transform: "rotateY(180deg)" }}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:28px_28px]"
              />
              <span aria-hidden className="absolute left-4 top-4 h-6 w-6 rounded-tl-lg border-l border-t border-neon/70" />
              <span aria-hidden className="absolute right-4 top-4 h-6 w-6 rounded-tr-lg border-r border-t border-neon/70" />
              <span aria-hidden className="absolute bottom-4 left-4 h-6 w-6 rounded-bl-lg border-b border-l border-neon/70" />
              <span aria-hidden className="absolute bottom-4 right-4 h-6 w-6 rounded-br-lg border-b border-r border-neon/70" />
              <p className="relative font-display text-6xl font-bold tracking-[-0.04em] text-white">MA</p>
              <p className="relative font-mono text-[12px] uppercase tracking-[0.14em] text-silver">
                Full Stack AI Developer
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Pause control (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-pressed={paused}
        aria-label={paused ? "Resume card animation" : "Pause card animation"}
        className="glass absolute -top-2 right-2 z-30 flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:border-neon/60 hover:text-neon-soft"
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </button>

      {TAGS.map((tag) => (
        <motion.span
          key={tag.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: tag.delay }}
          className={`glass-soft absolute hidden items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[12px] text-silver lg:flex ${tag.className}`}
        >
          <span aria-hidden className="h-1 w-1 rounded-full bg-neon" />
          {tag.label}
        </motion.span>
      ))}

      {/* Skills sit below the photo, never on top of it. */}
      <div className="glass-soft relative z-10 mt-6 rounded-[18px] px-4 py-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="truncate font-mono text-[11px] uppercase tracking-[0.1em] text-neon-soft">
            Full Stack AI Developer
          </p>
          <p className="shrink-0 font-mono text-[12px] text-silver">
            <span className="nums text-white">{total}</span> tools
          </p>
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
          {skills.map((group) => (
            <li
              key={group.group}
              className="flex items-baseline justify-between gap-2 font-mono text-[12px] text-silver"
            >
              <span className="truncate">{group.group}</span>
              <span className="nums shrink-0 text-white">{group.items.length}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
