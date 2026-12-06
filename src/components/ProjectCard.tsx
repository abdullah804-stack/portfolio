"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ProjectMedia from "./ProjectMedia";
import StatusBadge from "./StatusBadge";
import { ArrowIcon } from "./icons";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const stat = project.stats[0];
  const portrait = project.videoAspect === "portrait";
  const stack = project.stack.slice(0, 3);
  const extra = project.stack.length - stack.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group glass relative flex h-full flex-col overflow-hidden rounded-[26px] p-2.5 transition duration-500 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_50px_90px_-60px_rgba(255,255,255,0.5),0_0_60px_-32px_rgba(91,140,255,0.65)]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[19px] bg-graphite">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]">
            {portrait ? (
              <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(90%_70%_at_50%_20%,rgba(255,255,255,0.09),transparent_70%)]">
                <div className="aspect-[9/16] h-[92%] overflow-hidden rounded-[15px] border border-white/15 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.9)] transition-colors duration-500 group-hover:border-white/35">
                  <ProjectMedia
                    name={project.name}
                    video={project.video}
                    poster={project.poster}
                    sizes="(min-width: 1024px) 20vw, 40vw"
                  />
                </div>
              </div>
            ) : (
              <ProjectMedia
                name={project.name}
                video={project.video}
                poster={project.poster}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
            )}
          </div>

          <div className="absolute left-3 top-3">
            <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          </div>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 rounded-full border border-white/15 bg-black/55 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-silver opacity-0 backdrop-blur-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            read the case study
            <ArrowIcon className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl leading-none text-pearl transition-colors duration-500 group-hover:text-white">
              {project.name}
            </h3>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-chrome">
              {project.kind === "web" ? "Web" : "Mobile"}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-silver/65">
            {project.tagline}
          </p>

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
