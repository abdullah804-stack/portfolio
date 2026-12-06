"use client";

import { useEffect, useState } from "react";
import { GithubIcon } from "./icons";

type Activity = {
  days: { date: string; count: number }[];
  total: number;
  latest: { repo: string; message: string; date: string } | null;
};

export default function GithubStrip({ user }: { user: string }) {
  const [data, setData] = useState<Activity | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => setError(true));
  }, []);

  if (error) return null;

  const max = Math.max(1, ...(data?.days.map((d) => d.count) ?? [1]));

  return (
    <div className="card rounded-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-silver">
            <GithubIcon />
          </span>
          <p className="text-silver">
            {data ? (
              <>
                <span className="stats-nums font-mono text-2xl text-pearl">{data.total}</span> commits
                in the last 14 days
              </>
            ) : (
              "Loading activity"
            )}
          </p>
        </div>
        <a
          href={`https://github.com/${user}`}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline font-mono text-[12px] text-chrome transition-colors hover:text-pearl"
        >
          @{user}
        </a>
      </div>

      <div
        className="mt-6 flex h-16 items-end gap-1.5"
        role="img"
        aria-label="Commits per day for the last 14 days"
      >
        {(data?.days ?? Array.from({ length: 14 }, (_, i) => ({ date: String(i), count: 0 }))).map((d) => (
          <div
            key={d.date}
            title={`${d.date}: ${d.count} commits`}
            className={`flex-1 rounded-sm ${d.count ? "bg-accent" : "bg-white/[0.08]"}`}
            style={{ height: `${d.count ? Math.max(14, (d.count / max) * 100) : 8}%` }}
          />
        ))}
      </div>

      {data?.latest && (
        <p className="mt-4 truncate font-mono text-[12px] text-chrome">
          Latest: <span className="text-silver">{data.latest.message}</span> in {data.latest.repo}
        </p>
      )}
    </div>
  );
}
