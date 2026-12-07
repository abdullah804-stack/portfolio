import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { DownloadIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Quick view" };

export default function QuickPage() {
  const shown = projects.filter((p) => !p.summary.startsWith("TODO"));

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-14 md:px-8">
      <header className="border-b border-white/[0.08] pb-8">
        <h1 className="font-display text-5xl text-white md:text-6xl">{profile.name}</h1>
        <p className="mt-2 font-display text-2xl text-silver">{profile.title}</p>
        <p className="mt-4 label">
          {profile.email}
        </p>
        <p className="mt-2 font-mono text-[12px]">
          <a className="text-silver underline decoration-white/25 underline-offset-4" href={profile.linkedin}>
            LinkedIn
          </a>{" "}
          ·{" "}
          <a className="text-silver underline decoration-white/25 underline-offset-4" href={profile.github}>
            GitHub
          </a>
        </p>
        <a href={profile.cvUrl} download className="btn btn-ghost no-print mt-6 px-5 py-2.5 text-sm">
          <DownloadIcon /> Download CV
        </a>
      </header>

      <section className="mt-10">
        <h2 className="label">Summary</h2>
        <p className="mt-3 leading-relaxed text-silver/75">{profile.summary}</p>
      </section>

      <section className="mt-10">
        <h2 className="label">Projects</h2>
        <ul className="mt-3">
          {shown.map((p) => (
            <li key={p.slug} className="border-b border-white/[0.06] py-5">
              <Link
                href={`/projects/${p.slug}`}
                className="font-display text-2xl text-white transition hover:text-neon-soft"
              >
                {p.name}
              </Link>
              <p className="mt-1.5 text-[15px] leading-relaxed text-silver/65">{p.summary}</p>
              <p className="mt-2 label">
                {p.stats.map((s) => `${s.value} ${s.label}`).join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="label">Skills</h2>
        <dl className="mt-3 space-y-3">
          {profile.skills.map((g) => (
            <div key={g.group} className="grid gap-1 md:grid-cols-[10rem_1fr]">
              <dt className="text-white">{g.group}</dt>
              <dd className="text-[15px] leading-relaxed text-silver/65">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="label">Certifications</h2>
          <ul className="mt-3 space-y-1.5 text-[15px] text-silver/65">
            {profile.certifications.map((c) => (
              <li key={c.name}>
                {c.name} <span className="label">({c.date})</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="label">Education</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-silver/65">
            {profile.education.degree}, {profile.education.school}, {profile.education.years}
          </p>
        </div>
      </section>
    </div>
  );
}
