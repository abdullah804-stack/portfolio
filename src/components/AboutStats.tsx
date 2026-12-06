"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

function Counter({ to }: { to: number }) {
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
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="font-display text-4xl leading-none text-pearl md:text-5xl">
      {value}
    </span>
  );
}

export default function AboutStats({ items }: { items: { label: string; value: number }[] }) {
  return (
    <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="glass rounded-[20px] px-4 py-5 transition-[border-color,transform] duration-500 hover:-translate-y-0.5 hover:border-white/25"
        >
          <dt className="sr-only">{item.label}</dt>
          <dd>
            <Counter to={item.value} />
            <span className="mt-2 block font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-chrome">
              {item.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
