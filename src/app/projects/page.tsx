import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import ProjectFan from "@/components/ProjectFan";
import { RevealHeading, RevealLabel, RevealText } from "@/components/Reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const web = projects.filter((p) => p.kind === "web");
  const mobile = projects.filter((p) => p.kind === "mobile");

  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <header className="grid items-center gap-8 lg:grid-cols-[1fr_560px] lg:gap-10">
        <div>
          <RevealLabel className="flex items-center gap-2">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-neon" />
            index — {String(projects.length).padStart(2, "0")} products
          </RevealLabel>
          <RevealHeading
            as="h1"
            text="Selected work"
            className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white"
          />
          <RevealText
            as="p"
            delay={0.1}
            className="mt-4 max-w-xl text-[17px] leading-[1.65] text-silver"
          >
            Products I designed, built and shipped, from the data model to the deployed interface.
          </RevealText>
          <RevealText delay={0.18} className="mt-6 flex flex-wrap items-center gap-2">
            <span className="chip">{web.length} web products</span>
            <span className="chip">{mobile.length} mobile apps</span>
            <span className="chip">Built end to end</span>
          </RevealText>
        </div>

        <div className="lg:pl-4">
          <ProjectFan />
        </div>
      </header>

      {web.length > 0 && (
        <section className="mt-14 md:mt-20" aria-labelledby="web-heading">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <RevealLabel className="text-neon-soft">01 — Web</RevealLabel>
              <RevealHeading
                as="h2"
                text="End-to-end products"
                delay={0.05}
                className="mt-2 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-white"
              />
              <p className="mt-2 max-w-md text-[14px] leading-relaxed text-silver">
                Full-stack builds with live data, authentication and deployed interfaces.
              </p>
            </div>
            <span className="nums label shrink-0">{String(web.length).padStart(2, "0")}</span>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">
            {web.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {mobile.length > 0 && (
        <section className="mt-14 md:mt-20" aria-labelledby="mobile-heading">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <RevealLabel className="text-neon-soft">02 — Mobile</RevealLabel>
              <RevealHeading
                as="h2"
                text="Mobile apps"
                delay={0.05}
                className="mt-2 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-white"
              />
              <p className="mt-2 max-w-md text-[14px] leading-relaxed text-silver">
                Native-feeling apps for Android and iOS, from onboarding to the last screen.
              </p>
            </div>
            <span className="nums label shrink-0">{String(mobile.length).padStart(2, "0")}</span>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 md:gap-6">
            {mobile.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
