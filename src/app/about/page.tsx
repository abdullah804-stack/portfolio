import type { Metadata } from "next";
import GithubStrip from "@/components/GithubStrip";
import AboutStats from "@/components/AboutStats";
import SkillsShowcase from "@/components/SkillsShowcase";
import { projects } from "@/data/projects";
import { GithubIcon, LinkedinIcon, MailIcon, DownloadIcon } from "@/components/icons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "About" };

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: "LinkedIn", value: "muhammad-abdullah-11ma11", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", value: profile.githubUser, href: profile.github, Icon: GithubIcon },
];

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-4">
      <h2 className="font-display text-3xl text-pearl md:text-4xl">{children}</h2>
      <span className="font-mono text-[11px] text-chrome">{index}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <header className="max-w-3xl">
        <p className="font-mono text-[11px] text-chrome">profile</p>
        <h1 className="chrome-text mt-4 font-display text-6xl leading-[0.92] md:text-8xl">About</h1>
        <p className="mt-6 text-lg leading-relaxed text-silver/75 md:text-xl">{profile.summary}</p>
        <AboutStats
          items={[
            { value: profile.skills.reduce((n, g) => n + g.items.length, 0), label: "tools in the stack" },
            { value: profile.skills.length, label: "skill areas" },
            { value: projects.length, label: "products shipped" },
            { value: profile.certifications.length, label: "certifications" },
          ]}
        />
      </header>

      <section className="mt-16" aria-labelledby="skills">
        <div id="skills">
          <SectionLabel index="01">Skills</SectionLabel>
        </div>
        <SkillsShowcase />
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2" aria-label="Certifications and education">
        <div>
          <SectionLabel index="02">Certifications</SectionLabel>
          <ul className="mt-5">
            {profile.certifications.map((c) => (
              <li
                key={c.name}
                className="group flex items-baseline justify-between gap-4 border-b border-white/[0.06] py-4 transition-colors duration-300 hover:border-accent/30"
              >
                <span className="flex items-baseline gap-2.5 text-silver/80 transition-colors duration-300 group-hover:text-pearl">
                  <span
                    aria-hidden
                    className="h-1 w-1 shrink-0 rounded-full bg-accent/60 transition-transform duration-300 group-hover:scale-150"
                  />
                  {c.name}
                </span>
                <span className="shrink-0 font-mono text-[11px] text-chrome">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionLabel index="03">Education</SectionLabel>
          <div className="mt-5 glass rounded-[24px] p-6">
            <p className="font-display text-2xl text-pearl">{profile.education.degree}</p>
            <p className="mt-2 text-silver/65">{profile.education.school}</p>
            <p className="mt-1 font-mono text-[11px] text-chrome">{profile.education.years}</p>
          </div>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="activity">
        <div id="activity">
          <SectionLabel index="04">Shipping lately</SectionLabel>
        </div>
        <div className="mt-6">
          <GithubStrip user={profile.githubUser} />
        </div>
      </section>

      <section className="mt-16" aria-labelledby="contact">
        <div id="contact">
          <SectionLabel index="05">Contact</SectionLabel>
        </div>
        <p className="mt-5 max-w-xl text-silver/65">
          Open to full stack AI and LLM engineering roles.
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group glass flex h-full flex-col gap-4 rounded-[24px] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-silver transition group-hover:bg-white group-hover:text-ink">
                  <Icon />
                </span>
                <span className="font-display text-xl text-pearl">{label}</span>
                <span className="break-all font-mono text-[11px] leading-relaxed text-chrome">{value}</span>
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.cvUrl} download className="btn btn-primary mt-8">
          <DownloadIcon /> Download CV
        </a>
      </section>
    </div>
  );
}
