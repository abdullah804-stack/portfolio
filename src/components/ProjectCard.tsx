"use client";

import Link from "next/link";
import ProjectMedia from "./ProjectMedia";
import StatusBadge from "./StatusBadge";
import Reveal from "./Reveal";
import { ArrowIcon } from "./icons";
import { useSpotlight } from "@/lib/useSpotlight";
import type { Project } from "@/data/projects";

/**
 * Web projects read as a browser window; mobile apps read as a phone.
 * The card lifts 4px on hover, the media scales to 1.03 and a lime spotlight
 * follows the cursor.
 */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const stat = project.stats[0];
  const mobile = project.kind === "mobile";
  const stack = project.stack.slice(0, 3);
  const extra = project.stack.length - stack.length;
  const host = project.live?.replace(/^https?:\/\//, "").replace(/\/$/, "");

  const onSpotlight = useSpotlight<HTMLAnchorElement>();

  return (
    <Reveal as="article" delay={(index % 2) * 0.07} y={24} className="h-full">
      <Link
        href={`/projects/${project.slug}`}
        onPointerMove={onSpotlight}
        className="card-interactive group relative flex h-full flex-col overflow-hidden rounded-card p-2.5 hover:-translate-y-1"
      >
        <div className="relative">
          {mobile ? (
            <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-media border border-line bg-coal">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_118%,rgba(198,244,50,0.16),transparent_62%)]" />

              <div className="relative h-[93%] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                <div className="relative h-full aspect-[9/19] rounded-[2.2rem] border-[6px] border-raised bg-black shadow-[0_34px_60px_-32px_rgba(0,0,0,1),inset_0_0_0_1px_rgba(255,255,255,0.12)]">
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

                  <span aria-hidden className="absolute -right-[9px] top-[20%] h-6 w-[3px] rounded-full bg-white/25" />
                  <span aria-hidden className="absolute -right-[9px] top-[32%] h-12 w-[3px] rounded-full bg-white/20" />
                  <span aria-hidden className="absolute -left-[9px] top-[26%] h-9 w-[3px] rounded-full bg-white/20" />
                </div>
              </div>
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-media border border-line bg-coal">
              <div className="flex h-10 items-center gap-2 border-b border-line bg-black/30 px-3">
                <span aria-hidden className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/15" />
                  <span className="h-2 w-2 rounded-full bg-accent/60" />
                </span>
                <span className="ml-1 flex h-6 min-w-0 flex-1 items-center gap-2 rounded-md border border-line bg-black/40 px-2 font-mono text-[12px] text-chrome">
                  <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-accent" />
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

          <div className="absolute left-3 top-3">
            <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          </div>

          <span className="glass pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 rounded-full px-4 py-2 font-mono text-[12px] uppercase tracking-[0.14em] text-silver opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            read the case study
            <ArrowIcon className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="flex flex-1 flex-col px-3.5 pb-3.5 pt-5">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-display text-3xl font-semibold leading-none tracking-[-0.02em] text-pearl">
              {project.name}
            </h3>
            <span className="label flex shrink-0 items-center gap-1.5">
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              {mobile ? "Mobile app" : "Web app"}
            </span>
          </div>

          <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-silver">{project.tagline}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {stack.map((s) => (
              <li key={s} className="chip px-2.5 py-1">
                {s}
              </li>
            ))}
            {extra > 0 && <li className="chip px-2.5 py-1 text-chrome">+{extra}</li>}
          </ul>

          <div className="mt-auto flex items-center justify-between gap-3 pt-6">
            <p className="min-w-0 truncate text-[13px] text-chrome">
              {stat ? (
                <>
                  <span className="stats-nums font-mono text-[13px] text-pearl">{stat.value}</span>{" "}
                  {stat.label}
                </>
              ) : null}
            </p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-silver transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
