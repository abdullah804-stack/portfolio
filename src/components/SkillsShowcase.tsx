"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

const segmentColors = ["#F3F5F8", "#C7CED8", "#5B8CFF", "#9AA3B0", "#E6EBF2", "#7C8698"];

function GroupIcon({ group, className }: { group: string; className?: string }) {
  const p = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };

  switch (group) {
    case "Languages":
      return (
        <svg {...p}>
          <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
          <path d="M13 5.5 11 18.5" />
        </svg>
      );
    case "Full stack":
      return (
        <svg {...p}>
          <path d="m12 3.5 8 4-8 4-8-4z" />
          <path d="m4 12 8 4 8-4" />
          <path d="m4 16.5 8 4 8-4" />
        </svg>
      );
    case "Generative AI":
      return (
        <svg {...p}>
          <path d="M12 3.5c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />
          <path d="M18.5 16.5c.2 1.5.8 2.1 2.3 2.3-1.5.2-2.1.8-2.3 2.3-.2-1.5-.8-2.1-2.3-2.3 1.5-.2 2.1-.8 2.3-2.3z" />
        </svg>
      );
    case "Machine learning":
      return (
        <svg {...p}>
          <circle cx="6" cy="6.5" r="2" />
          <circle cx="18" cy="6.5" r="2" />
          <circle cx="12" cy="17.5" r="2" />
          <path d="M6 8.5v3.5a2 2 0 0 0 2 2h1.5M18 8.5V12a2 2 0 0 1-2 2h-1.5" />
        </svg>
      );
    case "AI engineering":
      return (
        <svg {...p}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
          <path d="m7.5 9.5 3 2.5-3 2.5M13 14.5h4" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v12c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9V6" />
          <path d="M5 12c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9" />
        </svg>
      );
  }
}

function TotalCounter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.1,
      ease,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return <span ref={ref}>{value}</span>;
}

export default function SkillsShowcase() {
  const reduce = useReducedMotion();
  const groups = profile.skills;
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const max = Math.max(...groups.map((g) => g.items.length));
  const flat = Array.from(new Set(groups.flatMap((g) => g.items)));

  let cursor = 0;
  const segments = groups.map((g, i) => {
    const share = g.items.length / total;
    const seg = {
      group: g.group,
      count: g.items.length,
      share,
      start: cursor,
      color: segmentColors[i % segmentColors.length],
    };
    cursor += share;
    return seg;
  });

  return (
    <div className="mt-8">
      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        {/* Depth by area: bars race to their count when scrolled into view. */}
        <div className="glass rounded-[26px] p-6 md:p-7">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl text-pearl">Where the depth sits</h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-chrome">
              tools per area
            </span>
          </div>

          <ul className="mt-6 space-y-4">
            {segments.map((s, i) => (
              <li key={s.group}>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-[14px] text-silver">
                    <GroupIcon group={s.group} className="h-4 w-4 text-chrome" />
                    {s.group}
                  </span>
                  <span className="font-mono text-[11px] text-chrome">{s.count}</span>
                </div>
                <div className="mt-2 h-[5px] overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={reduce ? false : { width: 0 }}
                    whileInView={{ width: `${(s.count / max) * 100}%` }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 1, delay: i * 0.08, ease }}
                    className="h-full rounded-full"
                    style={{
                      backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.35), ${s.color})`,
                      boxShadow: `0 0 14px -4px ${s.color}`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Share donut: each segment sweeps in, then the legend fades up. */}
        <div className="glass flex flex-col justify-between rounded-[26px] p-6 md:p-7">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl text-pearl">Stack mix</h3>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-chrome">
              {groups.length} areas
            </span>
          </div>

          <div className="relative mx-auto my-6">
            <svg viewBox="0 0 140 140" className="h-44 w-44 -rotate-90">
              <circle cx="70" cy="70" r="54" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="11" />
              {segments.map((s, i) => (
                <motion.circle
                  key={s.group}
                  cx="70"
                  cy="70"
                  r="54"
                  fill="none"
                  stroke={s.color}
                  strokeWidth="11"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: Math.max(s.share - 0.01, 0.004), opacity: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1.1, delay: 0.1 + i * 0.1, ease }}
                  style={{ rotate: `${s.start * 360}deg`, transformOrigin: "70px 70px" }}
                />
              ))}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <TotalCounter to={total} />
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-chrome">
                tools in use
              </span>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {segments.map((s) => (
              <li key={s.group} className="flex items-center gap-2 text-[11px] text-silver/70">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                <span className="truncate">{s.group}</span>
                <span className="ml-auto font-mono text-[10px] text-chrome">
                  {Math.round(s.share * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Toolkit marquee: reads as a living list of everything in the stack. */}
      <div className="marquee relative mt-4 overflow-hidden rounded-[20px] border border-white/[0.07] bg-white/[0.025] py-3">
        <div className="marquee-track flex w-max items-center gap-6">
          {[...flat, ...flat].map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= flat.length}
              className="flex items-center gap-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-chrome"
            >
              <span className="h-1 w-1 rounded-full bg-accent/60" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* The full stack, grouped, with icons and hover light. */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {groups.map((g, i) => (
          <motion.div
            key={g.group}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: (i % 2) * 0.08, ease }}
            className="group glass relative overflow-hidden rounded-[24px] p-6 transition duration-500 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_40px_70px_-55px_rgba(255,255,255,0.5),0_0_50px_-34px_rgba(91,140,255,0.7)]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(91,140,255,0.22),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
            />
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-white/10 bg-white/[0.04] text-silver transition duration-500 group-hover:border-accent/40 group-hover:bg-accent/10 group-hover:text-pearl">
                  <GroupIcon group={g.group} />
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight text-pearl">{g.group}</h3>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-chrome">
                    {g.items.length} tools
                  </p>
                </div>
              </div>
              <span className="mt-1 font-mono text-[10px] text-chrome/60">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li
                  key={s}
                  className="chip transition-colors duration-300 hover:border-accent/40 hover:text-pearl"
                >
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
