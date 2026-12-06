"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ProjectMedia from "./ProjectMedia";
import StatusBadge from "./StatusBadge";
import { ArrowIcon } from "./icons";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const stat = project.stats[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group glass flex h-full flex-col overflow-hidden rounded-[26px] p-2.5 transition duration-500 hover:-translate-y-1 hover:border-white/25"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[19px] bg-graphite">
          <ProjectMedia
            name={project.name}
            video={project.video}
            poster={project.poster}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute left-3 top-3">
            <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl leading-none text-pearl">{project.name}</h3>
            <span className="shrink-0 font-mono text-[10px] text-chrome">
              {project.kind === "web" ? "Web" : "Mobile"}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-silver/65">
            {project.tagline}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <p className="min-w-0 truncate text-[13px] text-silver/55">
              {stat ? (
                <>
                  <span className="font-mono text-[13px] text-pearl">{stat.value}</span>{" "}
                  {stat.label}
                </>
              ) : null}
            </p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-silver transition duration-300 group-hover:border-white group-hover:bg-white group-hover:text-ink">
              <ArrowIcon className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
