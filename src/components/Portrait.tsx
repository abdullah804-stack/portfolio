"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { profile } from "@/data/profile";

/**
 * The portrait assembles itself: the photo is split into glass shards that fly
 * in from the edges, lock together, then hand over to the crisp image.
 * At rest it breathes on a slow idle float; on hover it lifts, tilts further and
 * picks up a cool accent rim. Click "replay" to build it again.
 * Drop your cut-out photo at /public/me.png (transparent background works best).
 */

const COLS = 6;
const ROWS = 8;

function noise(i: number) {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

const pieces = Array.from({ length: COLS * ROWS }, (_, i) => {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const cx = (col + 0.5) / COLS - 0.5;
  const cy = (row + 0.5) / ROWS - 0.5;
  const len = Math.hypot(cx, cy) || 1;
  return {
    i,
    col,
    row,
    x: (cx / len) * 210 + (noise(i) - 0.5) * 80,
    y: (cy / len) * 165 + (noise(i + 11) - 0.5) * 80,
    rotate: (noise(i + 5) - 0.5) * 40,
    delay: 0.16 + row * 0.065 + col * 0.014 + noise(i + 3) * 0.07,
  };
});

const tags = [
  { label: "Next.js", className: "left-[-14%] top-[18%]", delay: 0.2 },
  { label: "LLM pipelines", className: "right-[-16%] top-[42%]", delay: 0.35 },
  { label: "PostgreSQL", className: "left-[-10%] bottom-[16%]", delay: 0.5 },
];

const motes = [
  { className: "left-[6%] top-[12%] h-1 w-1", delay: "0s" },
  { className: "right-[4%] top-[30%] h-1.5 w-1.5", delay: "1.6s" },
  { className: "left-[2%] bottom-[38%] h-1 w-1", delay: "3.1s" },
  { className: "right-[8%] bottom-[10%] h-1 w-1", delay: "4.4s" },
];

export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [settled, setSettled] = useState(false);
  const [run, setRun] = useState(0);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [9, -9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-7.5, 7.5]);
  const haloX = useTransform(sx, [-0.5, 0.5], [34, -34]);
  const haloY = useTransform(sy, [-0.5, 0.5], [26, -26]);
  const sheenX = useTransform(sx, [-0.5, 0.5], [-18, 18]);

  useEffect(() => {
    if (reduce) {
      setSettled(true);
      return;
    }
    setSettled(false);
    const t = setTimeout(() => setSettled(true), 2350);
    return () => clearTimeout(t);
  }, [reduce, run]);

  function onMove(e: React.PointerEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="group relative mx-auto w-full max-w-[350px] sm:max-w-[390px] lg:max-w-[420px]"
      style={{ perspective: 1200 }}
    >
      {/* Ambient halo: silver core with one cool accent bloom behind it. */}
      <motion.div style={{ x: haloX, y: haloY }} className="pointer-events-none absolute -inset-20 -z-10">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16),transparent_62%)] opacity-70 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
        <div className="accent-breathe absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.22),transparent_66%)] opacity-45 blur-3xl transition-opacity duration-700 group-hover:opacity-90" />
      </motion.div>

      {/* Idle float: slow, breathing drift so the frame never sits dead still. */}
      <div className={reduce ? "relative" : "portrait-idle relative"}>
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        >
          <div
            aria-hidden
            className="absolute -inset-[2px] rounded-[36px] bg-[conic-gradient(from_180deg,rgba(255,255,255,0.62),rgba(91,140,255,0.4)_16%,rgba(255,255,255,0.02)_32%,rgba(255,255,255,0.42)_50%,rgba(91,140,255,0.32)_68%,rgba(255,255,255,0.02)_84%,rgba(255,255,255,0.62))] opacity-60 blur-[0.5px] animate-[spin-slow_18s_linear_infinite] transition-opacity duration-700 group-hover:opacity-100"
          />

          <div className="relative overflow-hidden rounded-[34px] border border-white/15 bg-[#0A0C11] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_50px_120px_-60px_rgba(0,0,0,1)] transition-[border-color,box-shadow] duration-700 group-hover:border-white/35 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_0_1px_rgba(91,140,255,0.3),0_0_90px_-32px_rgba(91,140,255,0.55),0_60px_140px_-60px_rgba(0,0,0,1)]">
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,rgba(255,255,255,0.12),transparent_58%)]" />

            <div className="relative aspect-[1168/1347] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/me.png"
                alt="Portrait of Muhammad Abdullah"
                width={1168}
                height={1347}
                className={`absolute inset-0 h-full w-full object-contain transition-all duration-[900ms] ease-out group-hover:scale-[1.055] group-hover:brightness-110 group-hover:saturate-[1.08] ${
                  settled ? "opacity-100" : "opacity-0"
                }`}
              />

              {!reduce && !settled && (
                <div aria-hidden key={run} className="absolute inset-0">
                  {pieces.map((p) => (
                    <motion.span
                      key={p.i}
                      initial={{
                        opacity: 0,
                        x: p.x,
                        y: p.y,
                        rotate: p.rotate,
                        scale: 1.3,
                        filter: "blur(10px)",
                      }}
                      animate={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, filter: "blur(0px)" }}
                      transition={{ duration: 1, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute"
                      style={{
                        left: `${(p.col * 100) / COLS}%`,
                        top: `${(p.row * 100) / ROWS}%`,
                        width: `${100 / COLS + 0.4}%`,
                        height: `${100 / ROWS + 0.4}%`,
                        backgroundImage: "url(/me.png)",
                        backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
                        backgroundPosition: `${(p.col / (COLS - 1)) * 100}% ${
                          (p.row / (ROWS - 1)) * 100
                        }%`,
                        backgroundRepeat: "no-repeat",
                        boxShadow: "inset 0 0 0 0.5px rgba(255,255,255,0.16)",
                      }}
                    />
                  ))}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 1.1, delay: 1.75, times: [0, 0.35, 1] }}
                    className="absolute inset-0 bg-[linear-gradient(120deg,transparent_35%,rgba(255,255,255,0.65)_50%,transparent_65%)]"
                  />
                </div>
              )}

              {/* Living surface: travelling sheen, slow scan, accent motes. */}
              <motion.div
                aria-hidden
                style={{ x: sheenX }}
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div className="absolute -inset-y-12 w-1/3 animate-[sweep_7s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/15 to-transparent blur-md" />
                <div className="absolute inset-x-0 h-20 animate-[scanline_9s_linear_infinite] bg-gradient-to-b from-transparent via-white/[0.07] to-transparent" />
                <div className="absolute inset-x-0 h-px animate-[scanline_13s_linear_infinite] bg-gradient-to-r from-transparent via-accent/45 to-transparent" />
                {motes.map((m) => (
                  <span
                    key={m.className}
                    style={{ animationDelay: m.delay }}
                    className={`drift absolute rounded-full bg-accent/50 ${m.className}`}
                  />
                ))}
              </motion.div>

              <span
                aria-hidden
                className="pointer-events-none absolute left-5 top-5 h-6 w-6 rounded-tl-lg border-l border-t border-white/25 transition-all duration-500 group-hover:left-4 group-hover:top-4 group-hover:h-8 group-hover:w-8 group-hover:border-white/60"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute right-5 top-5 h-6 w-6 rounded-tr-lg border-r border-t border-white/25 transition-all duration-500 group-hover:right-4 group-hover:top-4 group-hover:h-8 group-hover:w-8 group-hover:border-white/60"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-5 left-5 h-6 w-6 rounded-bl-lg border-b border-l border-white/15 transition-all duration-500 group-hover:bottom-4 group-hover:left-4 group-hover:border-accent/80"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute bottom-5 right-5 h-6 w-6 rounded-br-lg border-b border-r border-white/15 transition-all duration-500 group-hover:bottom-4 group-hover:right-4 group-hover:border-accent/80"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/35 px-4 py-2.5 backdrop-blur-xl transition-colors duration-500 group-hover:border-white/25 group-hover:bg-black/50">
                <span className="truncate font-mono text-[11px] text-silver">@{profile.githubUser}</span>
                <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-chrome">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="ping-soft absolute inset-0 rounded-full bg-emerald-400" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  open to work
                </span>
              </div>

              <button
                type="button"
                onClick={() => setRun((r) => r + 1)}
                aria-label="Replay the portrait assembly"
                className="absolute right-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 font-mono text-[10px] text-silver opacity-0 backdrop-blur-xl transition duration-300 hover:border-accent/60 hover:text-pearl focus-visible:opacity-100 group-hover:opacity-100"
              >
                ↻ replay
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {tags.map((t) => (
        <motion.span
          key={t.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7 + t.delay, duration: 0.7 }}
          className={`glass-soft absolute hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] text-silver transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-white/30 group-hover:text-pearl lg:flex ${t.className}`}
        >
          <span aria-hidden className="h-1 w-1 rounded-full bg-accent/70" />
          {t.label}
        </motion.span>
      ))}
    </div>
  );
}
