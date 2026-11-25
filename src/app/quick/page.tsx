import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { DownloadIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Quick view" };

export default function QuickPage() {
  const shown = projects.filter((p) => !p.summary.startsWith("TODO"));

  return (
    <div className="mx-auto max-w-3xl px-6 md:px-10">
      <header>
        <h1 className="font-display text-5xl font-medium tracking-tight md:text-6xl">{profile.name}</h1>
        <p className="mt-2 font-display text-2xl italic text-gold-deep">{profile.title}</p>
        <p className="mt-4 text-slate">
          {profile.location} · {profile.email}
        </p>
        <p className="mt-1 text-slate">
          <a className="inline-flex items-center py-3 -my-3 underline decoration-gold underline-offset-4" href={profile.linkedin}>
            LinkedIn
          </a>{" "}
          ·{" "}
          <a className="inline-flex items-center py-3 -my-3 underline decoration-gold underline-offset-4" href={profile.github}>
            GitHub
          </a>
        </p>
        <a
          href={profile.cvUrl}
          download
          className="no-print mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-white"
        >
          <DownloadIcon /> Download CV
        </a>
      </header>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">Summary</h2>
        <p className="mt-2 leading-relaxed text-slate">{profile.summary}</p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">Projects</h2>
        <ul className="mt-3 divide-y divide-mist">
          {shown.map((p) => (
            <li key={p.slug} className="py-3">
              <Link
                href={`/projects/${p.slug}`}
                className="inline-flex items-center py-2 font-display text-xl font-medium hover:text-gold-deep"
              >
                {p.name}
              </Link>
              <p className="mt-1 text-slate">{p.summary}</p>
              <p className="mt-1 text-sm text-slate">
                {p.stats.map((s) => `${s.value} ${s.label}`).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-slate">Two mobile apps (dental, invoice generator) are in the full site.</p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-medium">Skills</h2>
        <dl className="mt-3 space-y-2">
          {profile.skills.map((g) => (
            <div key={g.group} className="grid gap-1 md:grid-cols-[9rem_1fr]">
              <dt className="text-ink">{g.group}</dt>
              <dd className="text-slate">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-medium">Certifications</h2>
          <ul className="mt-2 space-y-1 text-slate">
            {profile.certifications.map((c) => (
              <li key={c.name}>
                {c.name} ({c.date})
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-medium">Education</h2>
          <p className="mt-2 text-slate">
            {profile.education.degree}, {profile.education.school}, {profile.education.years}
          </p>
        </div>
      </section>
    </div>
  );
}
