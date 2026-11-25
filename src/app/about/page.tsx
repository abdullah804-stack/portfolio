import type { Metadata } from "next";
import GithubStrip from "@/components/GithubStrip";
import { GithubIcon, LinkedinIcon, MailIcon, DownloadIcon } from "@/components/icons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "About" };

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: MailIcon },
  { label: "LinkedIn", value: "muhammad-abdullah-11ma11", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "GitHub", value: profile.githubUser, href: profile.github, Icon: GithubIcon },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 md:px-10">
      <h1 className="font-display text-5xl font-medium tracking-tight md:text-7xl">About</h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate">{profile.summary}</p>

      <section className="mt-16" aria-labelledby="skills">
        <h2 id="skills" className="font-display text-3xl italic text-gold-deep">
          Skills
        </h2>
        <div className="mt-6 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {profile.skills.map((g) => (
            <div key={g.group}>
              <h3 className="font-display text-2xl font-medium">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-mist bg-white px-3.5 py-1.5 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl italic text-gold-deep">Certifications</h2>
          <ul className="mt-5 space-y-3">
            {profile.certifications.map((c) => (
              <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-mist pb-3">
                <span>{c.name}</span>
                <span className="shrink-0 text-sm text-slate">{c.date}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl italic text-gold-deep">Education</h2>
          <p className="mt-5 font-display text-2xl font-medium">{profile.education.degree}</p>
          <p className="mt-1 text-slate">{profile.education.school}</p>
          <p className="mt-1 text-slate">{profile.education.years}</p>
        </div>
      </section>

      <section className="mt-16" aria-labelledby="activity">
        <h2 id="activity" className="mb-5 font-display text-3xl italic text-gold-deep">
          Shipping lately
        </h2>
        <GithubStrip user={profile.githubUser} />
      </section>

      <section className="mt-16" aria-labelledby="contact">
        <h2 id="contact" className="font-display text-3xl italic text-gold-deep">
          Contact
        </h2>
        <p className="mt-3 text-slate">Based in {profile.location}. Open to full stack AI and LLM engineering roles.</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {links.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 rounded-[20px] border border-mist bg-white p-5 transition hover:-translate-y-1 hover:border-gold"
              >
                <Icon className="text-gold-deep" />
                <span className="font-display text-xl">{label}</span>
                <span className="break-all text-sm text-slate">{value}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.cvUrl}
          download
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-white transition hover:bg-[#1b2d57]"
        >
          <DownloadIcon /> Download CV
        </a>
      </section>
    </div>
  );
}
