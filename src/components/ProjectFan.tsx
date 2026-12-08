"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { projects } from "@/data/projects";

const CARDS = [
  { slug: "dealflow", poster: "/posters/dealflow.png", name: "DealFlow", className: "left-0 top-[30px] -rotate-[7deg]", depth: 0.4 },
  { slug: "fluxo", poster: "/posters/fluxo.png", name: "Fluxo", className: "left-[23%] top-0 rotate-[4deg]", depth: 1 },
  { slug: "cleared", poster: "/posters/cleared.png", name: "Cleared", className: "left-[46%] top-[36px] -rotate-[2deg]", depth: 0.7 },
  { slug: "invoxa", poster: "/posters/invoxa.png", name: "Invoxa", className: "left-[69%] top-[8px] rotate-[7deg]", depth: 1.25 },
];

/** A fan of real posters, floating slowly with a gentle pointer parallax. */
export default function ProjectFan() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  const x0 = useTransform(sx, (v) => v * CARDS[0].depth);
  const x1 = useTransform(sx, (v) => v * CARDS[1].depth);
  const x2 = useTransform(sx, (v) => v * CARDS[2].depth);
  const x3 = useTransform(sx, (v) => v * CARDS[3].depth);
  const y0 = useTransform(sy, (v) => v * CARDS[0].depth);
  const y1 = useTransform(sy, (v) => v * CARDS[1].depth);
  const y2 = useTransform(sy, (v) => v * CARDS[2].depth);
  const y3 = useTransform(sy, (v) => v * CARDS[3].depth);
  const shifts = [
    { x: x0, y: y0 },
    { x: x1, y: y1 },
    { x: x2, y: y2 },
    { x: x3, y: y3 },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden={false}>
      <div
        ref={ref}
        onPointerMove={(event) => {
          if (reduce || event.pointerType !== "mouse") return;
          const rect = ref.current?.getBoundingClientRect();
          if (!rect) return;
          mx.set(((event.clientX - rect.left) / rect.width - 0.5) * 12);
          my.set(((event.clientY - rect.top) / rect.height - 0.5) * 12);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        className="relative h-[140px] sm:h-[185px]"
      >
        {CARDS.map((card, i) => (
          <motion.div
            key={card.slug}
            style={reduce ? { zIndex: i } : { x: shifts[i].x, y: shifts[i].y, zIndex: i }}
            className={`absolute w-[31%] ${card.className}`}
          >
            <Link
              href={`/projects/${card.slug}`}
              aria-label={`${card.name} case study`}
              className="glass neon-hover float-slow group block w-full rounded-[14px] p-1.5 sm:rounded-[16px] sm:p-2"
              style={{ animationDelay: `${i * 0.7}s` }}
            >
              <span className="relative block aspect-[3/2] overflow-hidden rounded-[8px] bg-coal sm:rounded-[10px]">
                <Image
                  src={card.poster}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 185px, 40vw"
                  className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                />
                <span className="absolute inset-x-2 bottom-2 truncate font-mono text-[12px] text-white">
                  {card.name}
                </span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>

      <p className="glass-soft mx-auto mt-6 flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[12px] text-silver">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-neon" />
        {projects.length} products shipped
      </p>
    </div>
  );
}
