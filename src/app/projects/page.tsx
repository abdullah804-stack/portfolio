import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const web = projects.filter((p) => p.kind === "web");
  const mobile = projects.filter((p) => p.kind === "mobile");

  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10">
      <h1 className="font-display text-5xl font-medium tracking-tight md:text-7xl">Selected work</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate">
        {projects.length} products I designed, built and shipped, from the data model to the deployed interface.
      </p>

      {web.length > 0 && (
        <section className="mt-14" aria-labelledby="web-heading">
          <h2 id="web-heading" className="mb-6 font-display text-3xl italic text-gold-deep">
            End-to-end products
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {web.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {mobile.length > 0 && (
        <section className="mt-16" aria-labelledby="mobile-heading">
          <h2 id="mobile-heading" className="mb-6 font-display text-3xl italic text-gold-deep">
            Mobile apps
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {mobile.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
