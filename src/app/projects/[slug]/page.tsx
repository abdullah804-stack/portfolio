import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCarousel from "@/components/ProjectCarousel";
import ProjectMedia from "@/components/ProjectMedia";
import StatusBadge from "@/components/StatusBadge";
import { RevealHeading, RevealLabel } from "@/components/Reveal";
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
        <div key={s.label} className="glass neon-hover rounded-[18px] p-5">
          <dt className="nums font-mono text-2xl leading-none text-white">{s.value}</dt>
          <dd className="mt-3 text-[13px] leading-snug text-silver">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProblemSolution({ project }: { project: Project }) {
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <section className="glass rounded-[20px] p-6 md:p-8">
        <p className="label">01 — the problem</p>
        <p className="mt-4 leading-relaxed text-silver">{project.problem}</p>
      </section>
      <section className="glass rounded-[20px] p-6 md:p-8">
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
      <div className="glass rounded-[22px] p-2.5">
        <div className="mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[16px] border border-white/10 bg-graphite">
          <ProjectMedia
            name={project.name}
            video={project.video}
            poster={project.phonePoster ?? project.poster}
            controls
            sizes="(min-width: 1024px) 340px, 90vw"
          />
        </div>
      </div>
    ) : (
      <div className="glass overflow-hidden rounded-[20px] p-2 md:p-2.5">
        <div className="aspect-video overflow-hidden rounded-[14px] bg-graphite">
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
        className="link-neon inline-flex items-center gap-2 font-mono text-[12px] text-chrome"
      >
        ← All projects
      </Link>

      <header className="mt-8 max-w-4xl">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
          <span className="label">{project.kind === "web" ? "web product" : "mobile app"}</span>
        </div>
        <RevealHeading
          as="h1"
          text={project.name}
          className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white"
        />
        <p className="mt-4 max-w-2xl text-[17px] leading-[1.65] text-silver md:text-lg">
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
            <section className="glass rounded-[20px] p-6 md:p-8">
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
            <section className="glass rounded-[20px] p-6 md:p-8">
              <p className="label">overview</p>
              <p className="mt-4 max-w-3xl text-[17px] leading-relaxed text-silver">{project.summary}</p>
            </section>
          </div>
          <ProblemSolution project={project} />
        </>
      )}

      <section className="mt-16" aria-labelledby="approach">
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
          <RevealHeading
            as="h2"
            text="How I approached it"
            className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-white"
          />
          <span className="nums label">03</span>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {project.challenges.map((c, i) => (
            <section key={c.title} className="glass neon-hover relative overflow-hidden rounded-[20px] p-6">
              <span
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-10 font-display text-[7rem] font-semibold leading-none text-white/[0.06]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="label">obstacle {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-white">
                {c.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-silver">{c.body}</p>
            </section>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="how">
        <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
          <RevealHeading
            as="h2"
            text="How it works"
            className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-white"
          />
          <span className="nums label">04</span>
        </div>
        <ol className="mt-8 grid gap-3 md:grid-cols-2">
          {project.how.map((step, i) => (
            <li key={i} className="glass flex gap-4 rounded-[18px] p-5">
              <span className="nums flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 font-mono text-[12px] text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="pt-0.5 text-[15px] leading-relaxed text-silver">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2 md:gap-14" aria-labelledby="features">
        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
            <h2
              id="features"
              className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.02em] text-white"
            >
              What it does
            </h2>
            <span className="nums label">05</span>
          </div>
          <ul className="mt-5 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-[15px] leading-relaxed text-silver">
                <span className="mt-2 h-1 w-3 shrink-0 rounded-full bg-neon" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
            <h2 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.02em] text-white">
              Built with
            </h2>
            <span className="nums label">06</span>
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
        className="group mt-20 flex items-center justify-between gap-4 rounded-[20px] border-t border-white/10 pt-8 transition-colors hover:border-neon/40"
      >
        <span>
          <RevealLabel>Next project</RevealLabel>
          <span className="mt-2 block font-display text-3xl font-semibold tracking-[-0.03em] text-white transition-colors group-hover:text-neon-soft md:text-4xl">
            {next.name}
          </span>
        </span>
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors group-hover:border-neon/70 group-hover:text-neon-soft">
          <ArrowIcon />
        </span>
      </Link>
    </article>
  );
}
