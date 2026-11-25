"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Arch-shaped portrait on a slow gold sunburst. The photo opens through an iris
 * reveal and tilts gently toward the pointer. Drop your photo at /public/me.png
 * (a cut-out or plain-background photo, portrait orientation, about 900x1100).
 */
export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [missing, setMissing] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18 });
  const sy = useSpring(my, { stiffness: 90, damping: 18 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const haloX = useTransform(sx, [-0.5, 0.5], [18, -18]);
  const haloY = useTransform(sy, [-0.5, 0.5], [18, -18]);

  function onMove(e: React.PointerEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto flex aspect-[4/5] w-full max-w-[460px] items-center justify-center"
      style={{ perspective: 1200 }}
    >
      <motion.div style={{ x: haloX, y: haloY }} className="pointer-events-none absolute inset-[-28%]">
        <div className="glow absolute inset-0" />
        <div className="sunburst absolute inset-0" />
      </motion.div>

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "circle(0% at 50% 42%)" }}
        animate={{ clipPath: "circle(80% at 50% 42%)" }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        className="relative h-[88%] w-[74%] overflow-hidden rounded-t-full rounded-b-[28px] border border-white/80 bg-gradient-to-b from-white to-gold-soft shadow-lift"
      >
        {missing ? (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-8xl italic text-gold-deep">MA</span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src="/me.png"
            alt="Portrait of Muhammad Abdullah"
            className="h-full w-full object-cover object-top"
            onError={() => setMissing(true)}
          />
        )}
      </motion.div>
    </div>
  );
}
