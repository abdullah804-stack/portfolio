import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const web = projects.filter((p) => p.kind === "web");
  const mobile = projects.filter((p) => p.kind === "mobile");

  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] text-chrome">index — {String(projects.length).padStart(2, "0")} products</p>
        <h1 className="mt-4 font-display text-5xl leading-[0.95] text-pearl md:text-7xl">
          Selected work
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-silver/70">
          Products I designed, built and shipped, from the data model to the deployed interface.
        </p>
      </header>

      {web.length > 0 && (
        <section className="mt-16 md:mt-20" aria-labelledby="web-heading">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
            <h2 id="web-heading" className="font-display text-2xl text-pearl md:text-3xl">
              End-to-end products
            </h2>
            <span className="font-mono text-[11px] text-chrome">{String(web.length).padStart(2, "0")}</span>
          </div>
          <div className="grid items-stretch gap-5 md:grid-cols-2">
            {web.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {mobile.length > 0 && (
        <section className="mt-16 md:mt-20" aria-labelledby="mobile-heading">
          <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
            <h2 id="mobile-heading" className="font-display text-2xl text-pearl md:text-3xl">
              Mobile apps
            </h2>
            <span className="font-mono text-[11px] text-chrome">{String(mobile.length).padStart(2, "0")}</span>
          </div>
          <div className="grid items-stretch gap-5 md:grid-cols-2">
            {mobile.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
