"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import ProjectMedia from "./ProjectMedia";
import StatusBadge from "./StatusBadge";
import { ArrowIcon } from "./icons";
import type { Project } from "@/data/projects";

/**
 * Web projects read as a browser window, mobile apps read as a phone.
 * A small 4 degree tilt follows the pointer while the card is hovered.
 */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const stat = project.stats[0];
  const mobile = project.kind === "mobile";
  const stack = project.stack.slice(0, 3);
  const extra = project.stack.length - stack.length;
  const host = project.live?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 170, damping: 24 });
  const sy = useSpring(my, { stiffness: 170, damping: 24 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [4, -4]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-3, 3]);

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/projects/${project.slug}`}
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => {
          setActive(false);
          mx.set(0);
          my.set(0);
        }}
        className="glass neon-hover group relative flex h-full flex-col overflow-hidden rounded-[20px] p-2.5"
      >
        <div ref={stage} onPointerMove={onMove} className="relative [perspective:1300px]">
          <motion.div
            style={
              reduce || !active
                ? undefined
                : { rotateX, rotateY, transformStyle: "preserve-3d" }
            }
            className="relative"
          >
            {mobile ? (
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-media border border-white/12 bg-coal">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[radial-gradient(circle_at_50%_118%,rgba(45,156,255,0.28),transparent_62%)]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:34px_34px]"
                />

                <div className="relative h-[93%] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
                  <div className="relative h-full aspect-[9/19] rounded-[2.2rem] border-[6px] border-graphite bg-black shadow-[0_34px_60px_-32px_rgba(0,0,0,1),inset_0_0_0_1px_rgba(255,255,255,0.14)]">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.55rem] bg-graphite">
                      <ProjectMedia
                        name={project.name}
                        video={project.video}
                        poster={project.phonePoster ?? project.poster}
                        sizes="(min-width: 1024px) 20vw, (min-width: 768px) 30vw, 45vw"
                      />
                      <span
                        aria-hidden
                        className="pointer-events-none absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-black/90"
                      />
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/25 to-transparent"
                      />
                    </div>

                    <span aria-hidden className="absolute -right-[9px] top-[20%] h-6 w-[3px] rounded-full bg-white/25" />
                    <span aria-hidden className="absolute -right-[9px] top-[32%] h-12 w-[3px] rounded-full bg-white/20" />
                    <span aria-hidden className="absolute -left-[9px] top-[26%] h-9 w-[3px] rounded-full bg-white/20" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-media border border-white/12 bg-coal">
                <div className="flex h-9 items-center gap-2 border-b border-white/10 bg-white/[0.04] px-3">
                  <span aria-hidden className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/25" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-neon/70" />
                  </span>
                  <span className="ml-1 flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/10 bg-black/45 px-2 font-mono text-[12px] text-chrome">
                    <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-neon" />
                    <span className="truncate">{host ?? `${project.slug}.app`}</span>
                  </span>
                  <span className="label hidden sm:block">web</span>
                </div>

                <div className="relative aspect-video w-full overflow-hidden bg-graphite">
                  <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <ProjectMedia
                      name={project.name}
                      video={project.video}
                      poster={project.poster}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
              </div>
            )}
          </motion.div>

          <div className={`absolute left-3 ${mobile ? "top-3" : "top-12"}`}>
            <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          </div>

          <span className="glass pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 rounded-full px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            read the case study
            <ArrowIcon className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold leading-none tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-neon-soft">
              {project.name}
            </h3>
            <span className="label flex shrink-0 items-center gap-1.5">
              <span aria-hidden className="h-1 w-1 rounded-full bg-neon" />
              {mobile ? "Mobile app" : "Web app"}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-silver">{project.tagline}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <li key={s} className="chip px-2.5 py-1 text-[12px]">
                {s}
              </li>
            ))}
            {extra > 0 && <li className="chip px-2.5 py-1 text-[12px] text-chrome">+{extra}</li>}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <p className="min-w-0 truncate text-[13px] text-chrome">
              {stat ? (
                <>
                  <span className="nums font-mono text-[13px] text-white">{stat.value}</span> {stat.label}
                </>
              ) : null}
            </p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/18 text-white transition-colors duration-300 group-hover:border-neon/70 group-hover:text-neon-soft">
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
