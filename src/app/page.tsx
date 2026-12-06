import Link from "next/link";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import { ArrowIcon, GithubIcon, LinkedinIcon, MailIcon } from "@/components/icons";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

const approach = [
  {
    title: "Interpret, then execute",
    body: "The model reads intent and returns structured data. Deterministic code decides what actually happens.",
  },
  {
    title: "Validated, not guessed",
    body: "Every LLM response passes a schema and a defined tool list before a single step runs.",
  },
  {
    title: "Shipped end to end",
    body: "Schema, API layer, interface and deployment are built together, not handed off between teams.",
  },
];

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-shell px-5 py-20 md:px-8 md:py-24" aria-labelledby="work">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] text-chrome">01 — selected work</p>
            <h2 id="work" className="mt-3 font-display text-4xl text-pearl md:text-5xl">
              Products, not demos.
            </h2>
          </div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm text-silver transition hover:text-pearl"
          >
            All {projects.length} projects
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-shell px-5 pb-20 md:px-8 md:pb-24" aria-labelledby="approach">
        <p className="font-mono text-[11px] text-chrome">02 — how I build</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {approach.map((a, i) => (
            <div key={a.title} className="glass rounded-[24px] p-6 md:p-7">
              <span className="font-mono text-xs text-chrome">0{i + 1}</span>
              <h3 className="mt-4 font-display text-[1.7rem] leading-tight text-pearl">{a.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-silver/65">{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-shell px-5 pb-24 md:px-8" aria-labelledby="contact">
        <div className="glass relative overflow-hidden rounded-[32px] px-6 py-12 md:px-12 md:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          />
          <p className="font-mono text-[11px] text-chrome">03 — contact</p>
          <h2 id="contact" className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] text-pearl md:text-6xl">
            Let&apos;s build something that has to work.
          </h2>
          <p className="mt-4 max-w-md text-silver/70">
            Open to full stack AI and LLM engineering roles, and to product work with a real release date.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              <MailIcon /> Email me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <LinkedinIcon /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <GithubIcon /> GitHub
            </a>
          </div>
        </div>

        <footer className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/[0.07] pt-6 font-mono text-[11px] text-chrome sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js and Tailwind</span>
        </footer>
      </section>
    </>
  );
}
