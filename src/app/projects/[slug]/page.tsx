import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCarousel from "@/components/ProjectCarousel";
import ProjectMedia from "@/components/ProjectMedia";
import StatusBadge from "@/components/StatusBadge";
import { ArrowIcon, ExternalIcon, GithubIcon } from "@/components/icons";
import { getProject, nextProject, projects } from "@/data/projects";
import type { Project } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

function Stats({ project, className = "" }: { project: Project; className?: string }) {
  if (project.stats.length === 0) return null;
  return (
    <dl className={`grid grid-cols-2 gap-3 ${className}`}>
      {project.stats.map((s) => (
        <div
          key={s.label}
          className="glass rounded-[22px] p-5 transition duration-300 hover:border-white/25"
        >
          <dt className="font-mono text-2xl leading-none text-pearl">{s.value}</dt>
          <dd className="mt-2.5 text-[13px] leading-snug text-silver/60">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProblemSolution({ project }: { project: Project }) {
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <section className="glass rounded-[26px] p-6 md:p-8">
        <p className="font-mono text-[11px] text-chrome">01 — the problem</p>
        <p className="mt-4 leading-relaxed text-silver/75">{project.problem}</p>
      </section>
      <section className="glass rounded-[26px] p-6 md:p-8">
        <p className="font-mono text-[11px] text-chrome">02 — the solution</p>
        <p className="mt-4 leading-relaxed text-silver/75">{project.solution}</p>
      </section>
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = nextProject(project.slug);
  const portrait = project.videoAspect === "portrait";

  const media = project.video ? (
    portrait ? (
      <div className="glass rounded-[32px] p-2.5">
        <div className="mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[26px] border border-white/10 bg-graphite">
          <ProjectMedia
            name={project.name}
            video={project.video}
            poster={project.poster}
            controls
            sizes="(min-width: 1024px) 340px, 90vw"
          />
        </div>
      </div>
    ) : (
      <div className="glass overflow-hidden rounded-[30px] p-2 md:p-2.5">
        <div className="aspect-video overflow-hidden rounded-[22px] bg-graphite">
          <ProjectMedia
            name={project.name}
            video={project.video}
            poster={project.poster}
            controls
            sizes="(min-width: 1280px) 1200px, 100vw"
          />
        </div>
      </div>
    )
  ) : (
    <ProjectCarousel
      name={project.name}
      images={project.carousel ?? (project.poster ? [project.poster] : [])}
    />
  );

  return (
    <article className="mx-auto max-w-shell px-5 pb-24 pt-8 md:px-8">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-2 font-mono text-[11px] text-chrome transition hover:text-pearl"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span> All projects
      </Link>

      <header className="mt-8 max-w-4xl">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-chrome">
            {project.kind === "web" ? "web product" : "mobile app"}
          </span>
        </div>
        <h1 className="chrome-text font-display text-6xl leading-[0.92] md:text-8xl">
          {project.name}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver/75 md:text-xl">
          {project.tagline}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Open live site <ExternalIcon />
            </a>
          )}
          {project.store && (
            <a href={project.store} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Get the app <ExternalIcon />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <GithubIcon /> Source code
            </a>
          )}
        </div>
      </header>

      {portrait ? (
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:items-start lg:gap-10">
          <div className="lg:sticky lg:top-6">{media}</div>
          <div>
            <section className="glass rounded-[26px] p-6 md:p-8">
              <p className="font-mono text-[11px] text-chrome">overview</p>
              <p className="mt-4 text-[17px] leading-relaxed text-silver/80">{project.summary}</p>
            </section>
            <Stats project={project} className="mt-4" />
            <ProblemSolution project={project} />
          </div>
        </div>
      ) : (
        <>
          <div className="mt-12">{media}</div>
          <Stats project={project} className="mt-10 md:grid-cols-3" />
          <div className="mt-4">
            <section className="glass rounded-[26px] p-6 md:p-8">
              <p className="font-mono text-[11px] text-chrome">overview</p>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-silver/80">
                {project.summary}
              </p>
            </section>
          </div>
          <ProblemSolution project={project} />
        </>
      )}

      <section className="mt-16" aria-labelledby="approach">
        <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
          <h2 id="approach" className="font-display text-3xl text-pearl md:text-4xl">
            How I approached it
          </h2>
          <span className="font-mono text-[11px] text-chrome">03</span>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {project.challenges.map((c, i) => (
            <section
              key={c.title}
              className="glass relative overflow-hidden rounded-[26px] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-10 font-display text-[7rem] italic leading-none text-white/[0.05]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-chrome">
                obstacle {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-pearl">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-silver/70">{c.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="how">
        <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
          <h2 id="how" className="font-display text-3xl text-pearl md:text-4xl">
            How it works
          </h2>
          <span className="font-mono text-[11px] text-chrome">04</span>
        </div>
        <ol className="mt-8 grid gap-3 md:grid-cols-2">
          {project.how.map((step, i) => (
            <li key={i} className="glass-soft flex gap-4 rounded-[22px] p-5 transition duration-300 hover:border-white/20">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 font-mono text-xs text-silver">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="pt-0.5 text-[15px] leading-relaxed text-silver/70">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14" aria-labelledby="features">
        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
            <h2 id="features" className="font-display text-3xl text-pearl">
              What it does
            </h2>
            <span className="font-mono text-[11px] text-chrome">05</span>
          </div>
          <ul className="mt-5 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-silver/70">
                <span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-white/30" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
            <h2 className="font-display text-3xl text-pearl">Built with</h2>
            <span className="font-mono text-[11px] text-chrome">06</span>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Link
        href={`/projects/${next.slug}`}
        className="group mt-20 flex items-center justify-between gap-4 rounded-[26px] border-t border-white/[0.08] pt-8 transition-colors hover:border-white/20"
      >
        <span>
          <span className="font-mono text-[11px] text-chrome">Next project</span>
          <span className="mt-2 block font-display text-4xl text-pearl md:text-5xl">{next.name}</span>
        </span>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 text-silver transition group-hover:border-white group-hover:bg-white group-hover:text-ink">
          <ArrowIcon />
        </span>
      </Link>
    </article>
  );
}
