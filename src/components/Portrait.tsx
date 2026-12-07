"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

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

/**
 * Player card that leans toward the pointer in 3D, lifts on hover and drags a
 * soft neon glare across the glass. Idle it just breathes with the ambient glow.
 */
export default function Portrait() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 150, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 150, damping: 18, mass: 0.4 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [12, -12]);

  const glareX = useTransform(sx, [-0.5, 0.5], [12, 88]);
  const glareY = useTransform(sy, [-0.5, 0.5], [8, 92]);
  const glare = useMotionTemplate`radial-gradient(180px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.32), rgba(124,200,255,0.18) 38%, transparent 68%)`;

  return (
    <div
      ref={stage}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = stage.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((event.clientX - rect.left) / rect.width - 0.5);
        my.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
      onPointerLeave={() => {
        setHovered(false);
        mx.set(0);
        my.set(0);
      }}
      className="group relative mx-auto w-full max-w-[300px] sm:max-w-[320px] lg:max-w-[344px]"
    >
      {/* Ambient glow */}
      <motion.div
        aria-hidden
        animate={{ opacity: hovered ? 0.95 : 0.6, scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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

      <div className="[perspective:1200px]">
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -95, scale: 0.9 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          transition={{ duration: reduce ? 0.6 : 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <motion.div
            style={
              reduce
                ? undefined
                : { rotateX, rotateY, transformStyle: "preserve-3d" }
            }
            animate={reduce ? undefined : { y: hovered ? -8 : 0, scale: hovered ? 1.03 : 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="relative aspect-[4/5] w-full"
          >
            <div className="relative h-full w-full overflow-hidden rounded-[26px] border border-white/22 bg-[radial-gradient(120%_85%_at_50%_100%,rgba(45,156,255,0.3),rgba(5,6,8,0.98)_64%)] shadow-glass">
              <Image
                src="/me.png"
                alt="Muhammad Abdullah"
                fill
                priority
                sizes="(min-width: 1024px) 344px, 300px"
                className="object-contain object-bottom will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Pointer glare */}
              <motion.div
                aria-hidden
                style={{ background: glare }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Neon rim that lights up on hover */}
              <motion.div
                aria-hidden
                animate={{ opacity: hovered ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                className="pointer-events-none absolute inset-0 rounded-[26px] shadow-[inset_0_0_0_1px_rgba(124,200,255,0.55),inset_0_-40px_70px_-40px_rgba(45,156,255,0.55)]"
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
          </motion.div>
        </motion.div>
      </div>

      {TAGS.map((tag) => (
        <motion.span
          key={tag.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: tag.delay }}
          className={`glass-soft absolute hidden items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[12px] text-silver transition-colors duration-300 group-hover:border-neon/40 group-hover:text-white lg:flex ${tag.className}`}
        >
          <span aria-hidden className="h-1 w-1 rounded-full bg-neon" />
          {tag.label}
        </motion.span>
      ))}
    </div>
  );
}
