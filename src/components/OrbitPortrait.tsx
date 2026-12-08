"use client";

import Image from "next/image";

const CHIPS = [
  { label: "Next.js", angle: -122 },
  { label: "RAG", angle: -58 },
  { label: "LLM evaluation", angle: -2 },
  { label: "PostgreSQL", angle: 58 },
  { label: "Python", angle: 122 },
  { label: "TypeScript", angle: 178 },
];

function Chip({ label, radius, angle }: { label: string; radius: number; angle: number }) {
  const rad = (angle * Math.PI) / 180;
  return (
    <span
      className="absolute left-1/2 top-1/2 flex items-center justify-center"
      style={{ transform: `translate(-50%,-50%) translate(${Math.cos(rad) * radius}px, ${Math.sin(rad) * radius}px)` }}
    >
      <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-white/[0.08] px-2.5 py-1 font-mono text-[12px] text-silver backdrop-blur-md">
        <span className="h-1 w-1 rounded-full bg-neon" />
        {label}
      </span>
    </span>
  );
}

/** Circular portrait with two counter-rotating rings; the chips stay upright. */
export default function OrbitPortrait() {
  return (
    <div
      aria-hidden
      className="relative mx-auto flex aspect-square w-full max-w-[320px] items-center justify-center max-[360px]:scale-[0.84]"
    >
      <div className="glow-breathe pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(45,156,255,0.2),transparent_72%)] blur-2xl" />

      <div className="ring-spin absolute inset-[42px] rounded-full border border-white/18" />
      <div className="ring-spin-reverse absolute inset-[82px] rounded-full border border-white/12" />

      {CHIPS.map((chip) => (
        <Chip key={chip.label} label={chip.label} radius={118} angle={chip.angle} />
      ))}

      {/* Portrait */}
      <div className="relative h-[132px] w-[132px] overflow-hidden rounded-full border border-white/25 bg-coal shadow-glass">
        <Image src="/me.png" alt="" fill sizes="132px" className="object-cover object-top" />
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_18%,transparent_46%,rgba(5,6,8,0.55)_100%)]" />
        <span className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-ink to-transparent" />
      </div>
    </div>
  );
}
