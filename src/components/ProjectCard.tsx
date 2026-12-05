"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ProjectMedia from "./ProjectMedia";
import StatusBadge from "./StatusBadge";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isTodo = project.tagline.startsWith("TODO");
  const stat = project.stats[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group block overflow-hidden rounded-[22px] border border-mist bg-white shadow-lift transition-transform duration-500 hover:-translate-y-1"
      >
        <div
          className={`relative overflow-hidden ${
            project.video ? "aspect-[16/10]" : "aspect-square"
          }`}
        >
          <ProjectMedia
            name={project.name}
            video={project.video}
            poster={project.poster}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute left-4 top-4">
            <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-display text-3xl font-medium tracking-tight">{project.name}</h3>
          <p className="mt-2 max-w-md leading-relaxed text-slate">
            {isTodo ? "Details coming soon." : project.tagline}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink">
              {stat ? (
                <>
                  <span className="font-display text-xl italic text-gold-deep">{stat.value}</span>{" "}
                  <span className="text-slate">{stat.label}</span>
                </>
              ) : null}
            </p>
            <span className="text-sm text-ink underline decoration-gold decoration-2 underline-offset-4">
              Open project
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
