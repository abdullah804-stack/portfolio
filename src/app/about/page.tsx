import type { Metadata } from "next";
import GithubStrip from "@/components/GithubStrip";
import AboutStats from "@/components/AboutStats";
import SkillsShowcase from "@/components/SkillsShowcase";
import OrbitPortrait from "@/components/OrbitPortrait";
import { RevealHeading, RevealLabel, RevealText } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { GithubIcon, LinkedinIcon, MailIcon, DownloadIcon } from "@/components/icons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "About" };

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: "LinkedIn", value: "muhammad-abdullah-11ma11", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", value: profile.githubUser, href: profile.github, Icon: GithubIcon },
];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
      <RevealHeading
        as="h2"
        text={children}
        className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-white"
      />
      <span className="nums label">{index}</span>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-shell px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <header className="grid items-center gap-10 lg:grid-cols-[1fr_360px] lg:gap-6">
        <div>
          <RevealLabel>profile</RevealLabel>
          <RevealHeading
            as="h1"
            text="About"
            className="mt-3 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white"
          />
          <RevealText
            as="p"
            delay={0.1}
            className="mt-4 max-w-2xl text-[17px] leading-[1.65] text-silver"
          >
            {profile.summary}
          </RevealText>
        </div>

        <div className="lg:pl-2">
          <OrbitPortrait />
        </div>
      </header>

      <AboutStats
        items={[
          { value: profile.skills.reduce((n, g) => n + g.items.length, 0), label: "tools in the stack" },
          { value: profile.skills.length, label: "skill areas" },
          { value: projects.length, label: "products shipped" },
          { value: profile.certifications.length, label: "certifications" },
        ]}
      />

      <section className="mt-14" aria-labelledby="skills">
        <div id="skills">
          <SectionLabel index="01">Skills</SectionLabel>
        </div>
        <SkillsShowcase />
      </section>

      <section className="mt-14 grid gap-10 md:grid-cols-2" aria-label="Certifications and education">
        <div>
          <SectionLabel index="02">Certifications</SectionLabel>
          <ul className="mt-5">
            {profile.certifications.map((c) => (
              <li
                key={c.name}
                className="flex items-baseline justify-between gap-4 border-b border-white/10 py-4"
              >
                <span className="flex items-baseline gap-2.5 text-silver">
                  <span aria-hidden className="h-1 w-1 shrink-0 rounded-full bg-neon" />
                  {c.name}
                </span>
                <span className="nums shrink-0 font-mono text-[12px] text-chrome">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionLabel index="03">Education</SectionLabel>
          <div className="glass mt-5 rounded-[20px] p-6">
            <p className="font-display text-xl font-semibold tracking-[-0.02em] text-white">
              {profile.education.degree}
            </p>
            <p className="mt-2 text-silver">{profile.education.school}</p>
            <p className="nums label mt-3">{profile.education.years}</p>
          </div>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="activity">
        <div id="activity">
          <SectionLabel index="04">Shipping lately</SectionLabel>
        </div>
        <div className="mt-6">
          <GithubStrip user={profile.githubUser} />
        </div>
      </section>

      <section className="mt-14" aria-labelledby="contact">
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
                className="glass neon-hover group flex h-full flex-col gap-4 rounded-[20px] p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors group-hover:border-neon/60 group-hover:text-neon-soft">
                  <Icon />
                </span>
                <span className="font-display text-lg font-semibold tracking-[-0.02em] text-white">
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
