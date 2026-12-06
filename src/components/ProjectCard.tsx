"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import ProjectMedia from "./ProjectMedia";
import StatusBadge from "./StatusBadge";
import { ArrowIcon } from "./icons";
import type { Project } from "@/data/projects";

/**
 * Web projects read as a browser window; mobile apps read as a phone.
 * Both shells tilt towards the pointer and settle back on leave.
 */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const stat = project.stats[0];
  const mobile = project.kind === "mobile";
  const stack = project.stack.slice(0, 3);
  const extra = project.stack.length - stack.length;
  const host = project.live?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 170, damping: 22 });
  const sy = useSpring(my, { stiffness: 170, damping: 22 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [7.5, -7.5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  function onMove(e: React.PointerEvent) {
    if (reduce) return;
    const r = stage.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group glass relative flex h-full flex-col overflow-hidden rounded-[28px] p-2.5 transition duration-500 hover:-translate-y-2 hover:border-white/25 hover:shadow-[0_50px_90px_-60px_rgba(255,255,255,0.5),0_0_70px_-30px_rgba(91,140,255,0.7)]"
      >
        <div
          ref={stage}
          onPointerMove={onMove}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          className="relative"
          style={{ perspective: 1300 }}
        >
          <motion.div
            style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative"
          >
            {mobile ? (
              <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[21px] border border-white/[0.09] bg-[radial-gradient(120%_90%_at_50%_0%,rgba(255,255,255,0.08),transparent_62%)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_118%,rgba(91,140,255,0.22),transparent_62%)] opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:34px_34px]" />

                <div className="phone-float relative h-[93%]">
                  <div className="relative h-full aspect-[9/19] rounded-[2.2rem] border-[6px] border-[#22262E] bg-black shadow-[0_34px_60px_-32px_rgba(0,0,0,1),inset_0_0_0_1px_rgba(255,255,255,0.14)] transition-transform duration-500 group-hover:scale-[1.045]">
                    <div className="relative h-full w-full overflow-hidden rounded-[1.55rem] bg-graphite">
                      <ProjectMedia
                        name={project.name}
                        video={project.video}
                        poster={project.poster}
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

                    <span
                      aria-hidden
                      className="absolute -right-[9px] top-[20%] h-6 w-[3px] rounded-full bg-white/25"
                    />
                    <span
                      aria-hidden
                      className="absolute -right-[9px] top-[32%] h-12 w-[3px] rounded-full bg-white/20"
                    />
                    <span
                      aria-hidden
                      className="absolute -left-[9px] top-[26%] h-9 w-[3px] rounded-full bg-white/20"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-[21px] border border-white/[0.09] bg-[#090B10] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_30px_70px_-45px_rgba(0,0,0,0.95)] transition-colors duration-500 group-hover:border-white/20">
                <div className="flex h-9 items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-3">
                  <span aria-hidden className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20 transition-colors duration-500 group-hover:bg-white/35" />
                    <span className="h-2 w-2 rounded-full bg-white/15 transition-colors duration-500 group-hover:bg-white/30" />
                    <span className="h-2 w-2 rounded-full bg-accent/45 transition-colors duration-500 group-hover:bg-accent" />
                  </span>
                  <span className="ml-1 flex h-5 min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/[0.08] bg-black/45 px-2 font-mono text-[9px] text-chrome">
                    <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-emerald-400/80" />
                    <span className="truncate">{host ?? `${project.slug}.app`}</span>
                  </span>
                  <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-chrome/70 sm:block">
                    web
                  </span>
                </div>

                <div className="relative aspect-video w-full overflow-hidden bg-graphite">
                  <div className="absolute inset-0 transition-transform duration-[1100ms] ease-out group-hover:scale-[1.035]">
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

          <div className="absolute left-3 top-3">
            <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          </div>

          <span className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-silver opacity-0 backdrop-blur-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            read the case study
            <ArrowIcon className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl leading-none text-pearl transition-colors duration-500 group-hover:text-white">
              {project.name}
            </h3>
            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-chrome">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent/80" />
              {mobile ? "Mobile app" : "Web app"}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-silver/65">{project.tagline}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-chrome transition-colors duration-500 group-hover:border-white/20 group-hover:text-silver"
              >
                {s}
              </li>
            ))}
            {extra > 0 && (
              <li className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10px] text-chrome/70">
                +{extra}
              </li>
            )}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <p className="min-w-0 truncate text-[13px] text-silver/55">
              {stat ? (
                <>
                  <span className="font-mono text-[13px] text-pearl">{stat.value}</span> {stat.label}
                </>
              ) : null}
            </p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-silver transition duration-300 group-hover:border-accent/70 group-hover:bg-white group-hover:text-ink">
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
