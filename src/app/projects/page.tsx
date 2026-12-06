import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const web = projects.filter((p) => p.kind === "web");
  const mobile = projects.filter((p) => p.kind === "mobile");

  return (
    <div className="mx-auto max-w-shell px-5 pb-28 pt-14 md:px-8 md:pt-20">
      <header className="relative max-w-3xl">
        <div
          aria-hidden
          className="absolute -left-5 top-2 hidden h-24 w-px bg-gradient-to-b from-accent/70 via-white/20 to-transparent md:block"
        />
        <p className="flex items-center gap-2 font-mono text-[11px] text-chrome">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
          index — {String(projects.length).padStart(2, "0")} products
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[0.95] text-pearl md:text-7xl">
          Selected work
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-silver/70">
          Products I designed, built and shipped, from the data model to the deployed interface.
        </p>
        <ul className="mt-8 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-chrome">
          <li className="chip">{web.length} web products</li>
          <li className="chip">{mobile.length} mobile apps</li>
          <li className="chip">Built end to end</li>
        </ul>
      </header>

      {web.length > 0 && (
        <section className="mt-16 md:mt-20" aria-labelledby="web-heading">
          <div className="mb-7 flex items-end justify-between gap-4 border-b border-white/[0.07] pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent/85">01 — Web</p>
              <h2 id="web-heading" className="mt-2 font-display text-2xl text-pearl md:text-3xl">
                End-to-end products
              </h2>
              <p className="mt-2 max-w-md text-[14px] leading-relaxed text-silver/55">
                Full-stack builds with live data, authentication and deployed interfaces.
              </p>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-chrome">
              {String(web.length).padStart(2, "0")}
            </span>
          </div>
          <div className="grid items-stretch gap-5 md:grid-cols-2 md:gap-6">
            {web.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {mobile.length > 0 && (
        <section className="mt-16 md:mt-24" aria-labelledby="mobile-heading">
          <div className="mb-7 flex items-end justify-between gap-4 border-b border-white/[0.07] pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent/85">02 — Mobile</p>
              <h2 id="mobile-heading" className="mt-2 font-display text-2xl text-pearl md:text-3xl">
                Mobile apps
              </h2>
              <p className="mt-2 max-w-md text-[14px] leading-relaxed text-silver/55">
                Native-feeling apps for Android and iOS, from onboarding to the last screen.
              </p>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-chrome">
              {String(mobile.length).padStart(2, "0")}
            </span>
          </div>
          <div className="grid items-stretch gap-5 md:grid-cols-2 md:gap-6">
            {mobile.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
