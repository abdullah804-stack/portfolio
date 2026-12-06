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
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
      <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold tracking-[-0.02em] text-pearl">
        {children}
      </h2>
      <span className="stats-nums label">{index}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-14 md:px-8 md:pt-20">
      <header className="max-w-3xl">
        <p className="label">profile</p>
        <h1 className="mt-4 font-display text-[clamp(3rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.035em] text-pearl">
          About
        </h1>
        <p className="mt-6 text-[17px] leading-[1.65] text-silver md:text-lg">{profile.summary}</p>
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
                className="group flex items-baseline justify-between gap-4 border-b border-line py-4"
              >
                <span className="flex items-baseline gap-2.5 text-silver">
                  <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {c.name}
                </span>
                <span className="stats-nums shrink-0 font-mono text-[12px] text-chrome">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionLabel index="03">Education</SectionLabel>
          <div className="card mt-5 rounded-card p-6">
            <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-pearl">
              {profile.education.degree}
            </p>
            <p className="mt-2 text-silver">{profile.education.school}</p>
            <p className="stats-nums label mt-3">{profile.education.years}</p>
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
        <p className="mt-5 max-w-xl text-silver">Open to full stack AI and LLM engineering roles.</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="card-interactive group flex h-full flex-col gap-4 rounded-card p-6 hover:-translate-y-1"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-silver transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <Icon />
                </span>
                <span className="font-display text-xl font-semibold tracking-[-0.02em] text-pearl">
                  {label}
                </span>
                <span className="break-all font-mono text-[12px] leading-relaxed text-chrome">
                  {value}
                </span>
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
