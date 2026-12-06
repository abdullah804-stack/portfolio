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
        <div key={s.label} className="card rounded-card p-5">
          <dt className="stats-nums font-mono text-2xl leading-none text-pearl">{s.value}</dt>
          <dd className="mt-3 text-[13px] leading-snug text-silver">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProblemSolution({ project }: { project: Project }) {
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <section className="card rounded-card p-6 md:p-8">
        <p className="label">01 — the problem</p>
        <p className="mt-4 leading-relaxed text-silver">{project.problem}</p>
      </section>
      <section className="card rounded-card p-6 md:p-8">
        <p className="label">02 — the solution</p>
        <p className="mt-4 leading-relaxed text-silver">{project.solution}</p>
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
      <div className="card rounded-[24px] p-2.5">
        <div className="mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-media border border-line bg-graphite">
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
      <div className="card overflow-hidden rounded-card p-2 md:p-2.5">
        <div className="aspect-video overflow-hidden rounded-media bg-graphite">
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
        className="link-underline inline-flex items-center gap-2 font-mono text-[12px] text-chrome transition-colors hover:text-pearl"
      >
        <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span> All
        projects
      </Link>

      <header className="mt-8 max-w-4xl">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          <span className="label">{project.kind === "web" ? "web product" : "mobile app"}</span>
        </div>
        <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.035em] text-pearl">
          {project.name}
        </h1>
        <p className="mt-5 max-w-2xl text-[17px] leading-[1.65] text-silver md:text-lg">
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
            <section className="card rounded-card p-6 md:p-8">
              <p className="label">overview</p>
              <p className="mt-4 text-[17px] leading-relaxed text-silver">{project.summary}</p>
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
            <section className="card rounded-card p-6 md:p-8">
              <p className="label">overview</p>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-silver">
                {project.summary}
              </p>
            </section>
          </div>
          <ProblemSolution project={project} />
        </>
      )}

      <section className="mt-16" aria-labelledby="approach">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <h2
            id="approach"
            className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.02em] text-pearl"
          >
            How I approached it
          </h2>
          <span className="stats-nums label">03</span>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {project.challenges.map((c, i) => (
            <section key={c.title} className="card-interactive group relative overflow-hidden rounded-card p-6">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-10 font-display text-[7rem] font-semibold leading-none text-white/[0.05]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="label">obstacle {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-pearl">
                {c.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-silver">{c.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="how">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <h2
            id="how"
            className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.02em] text-pearl"
          >
            How it works
          </h2>
          <span className="stats-nums label">04</span>
        </div>
        <ol className="mt-8 grid gap-3 md:grid-cols-2">
          {project.how.map((step, i) => (
            <li key={i} className="card flex gap-4 rounded-card p-5">
              <span className="stats-nums flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line font-mono text-[12px] text-silver">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="pt-0.5 text-[15px] leading-relaxed text-silver">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14" aria-labelledby="features">
        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h2
              id="features"
              className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.02em] text-pearl"
            >
              What it does
            </h2>
            <span className="stats-nums label">05</span>
          </div>
          <ul className="mt-5 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-silver">
                <span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.02em] text-pearl">
              Built with
            </h2>
            <span className="stats-nums label">06</span>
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
        className="group mt-20 flex items-center justify-between gap-4 rounded-card border-t border-line pt-8 transition-colors duration-200 hover:border-accent/40"
      >
        <span>
          <span className="label">Next project</span>
          <span className="mt-2 block font-display text-4xl font-semibold tracking-[-0.03em] text-pearl md:text-5xl">
            {next.name}
          </span>
        </span>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line text-silver transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
          <ArrowIcon />
        </span>
      </Link>
    </article>
  );
}
