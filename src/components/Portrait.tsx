"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { profile } from "@/data/profile";

/**
 * The portrait is revealed once: the frame unclips from the bottom while the
 * photo settles from a slight scale. One soft accent glow sits behind it and a
 * gentle pointer tilt (4 degrees) keeps it alive on desktop only.
 */

const tags = [
  { label: "Next.js", className: "left-[-14%] top-[18%]", delay: 0.85 },
  { label: "LLM pipelines", className: "right-[-16%] top-[42%]", delay: 1 },
  { label: "PostgreSQL", className: "left-[-10%] bottom-[16%]", delay: 1.15 },
];

export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [4, -4]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-3, 3]);

  function onMove(event: React.PointerEvent) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative mx-auto w-full max-w-[350px] sm:max-w-[390px] lg:max-w-[420px] [perspective:1200px]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-16 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(198,244,50,0.18),transparent_72%)] blur-3xl"
      />

      <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        <motion.div
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-frame border border-line bg-coal shadow-card"
        >
          <div className="relative aspect-[1168/1347] w-full overflow-hidden">
            <motion.div
              initial={reduce ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src="/me.png"
                alt="Portrait of Muhammad Abdullah"
                width={1168}
                height={1347}
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="h-full w-full object-contain"
              />
            </motion.div>

            <div className="glass absolute inset-x-3 bottom-3 flex items-center rounded-full px-4 py-2.5">
              <span className="truncate font-mono text-[12px] text-silver">
                @{profile.githubUser}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {tags.map((tag) => (
        <motion.span
          key={tag.label}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: reduce ? 0 : tag.delay, ease: [0.22, 1, 0.36, 1] }}
          className={`glass absolute hidden items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[12px] text-silver lg:flex ${tag.className}`}
        >
          <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
          {tag.label}
        </motion.span>
      ))}
    </div>
  );
}
