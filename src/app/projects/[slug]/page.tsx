import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectCarousel from "@/components/ProjectCarousel";
import ProjectMedia from "@/components/ProjectMedia";
import StatusBadge from "@/components/StatusBadge";
import { ArrowIcon, ExternalIcon, GithubIcon } from "@/components/icons";
import { getProject, nextProject, projects } from "@/data/projects";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.tagline } : {};
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = nextProject(project.slug);
  const todo = project.summary.startsWith("TODO");

  return (
    <article className="mx-auto max-w-5xl px-6 md:px-10">
      <Link
        href="/projects"
        className="inline-flex items-center py-3 text-sm text-slate underline-offset-4 hover:text-ink hover:underline"
      >
        All projects
      </Link>

      <header className="mt-6">
        <div className="mb-4">
          <StatusBadge slug={project.slug} hasLive={!!project.live} kind={project.kind} />
        </div>
        <h1 className="font-display text-5xl font-medium tracking-tight md:text-7xl">{project.name}</h1>
        <p className="mt-4 max-w-2xl text-xl leading-relaxed text-slate">
          {todo ? "Details coming soon." : project.tagline}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-white transition hover:bg-[#1b2d57]"
            >
              Open live site <ExternalIcon />
            </a>
          )}
          {project.store && (
            <a
              href={project.store}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-white transition hover:bg-[#1b2d57]"
            >
              Get the app <ExternalIcon />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3 transition hover:border-gold"
            >
              <GithubIcon /> Source code
            </a>
          )}
        </div>
      </header>

      {project.video ? (
        <div className="mt-10 aspect-video overflow-hidden rounded-[24px] border border-mist shadow-lift">
          <ProjectMedia name={project.name} video={project.video} poster={project.poster} controls />
        </div>
      ) : (
        <div className="mt-10">
          <ProjectCarousel
            name={project.name}
            images={project.carousel ?? (project.poster ? [project.poster] : [])}
          />
        </div>
      )}

      {project.stats.length > 0 && (
        <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-mist py-8 md:grid-cols-3">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-4xl italic text-gold-deep md:text-5xl">{s.value}</dt>
              <dd className="mt-1 text-slate">{s.label}</dd>
            </div>
          ))}
        </dl>
      )}

      {!todo && (
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="font-display text-3xl font-medium">The problem</h2>
            <p className="mt-3 max-w-prose leading-relaxed text-slate">{project.problem}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl font-medium">The solution</h2>
            <p className="mt-3 max-w-prose leading-relaxed text-slate">{project.solution}</p>
          </section>
        </div>
      )}

      {!todo && (
        <section className="mt-14">
          <h2 className="font-display text-3xl font-medium">How it works</h2>
          <ol className="mt-6 space-y-4">
            {project.how.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold font-display italic text-gold-deep">
                  {i + 1}
                </span>
                <p className="max-w-prose pt-0.5 leading-relaxed text-slate">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {!todo && (
        <section className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-medium">Features</h2>
            <ul className="mt-4 space-y-2.5 text-slate">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-medium">Built with</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li key={s} className="rounded-full border border-mist bg-white px-4 py-1.5 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Link
        href={`/projects/${next.slug}`}
        className="group mt-20 flex items-center justify-between gap-4 border-t border-mist pt-8"
      >
        <span>
          <span className="block text-sm text-slate">Next project</span>
          <span className="font-display text-4xl font-medium tracking-tight md:text-5xl">{next.name}</span>
        </span>
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 transition group-hover:border-gold group-hover:bg-gold-soft">
          <ArrowIcon />
        </span>
      </Link>
    </article>
  );
}
