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
    <div className="rounded-[22px] border border-mist bg-white p-6 shadow-lift">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <GithubIcon />
          <p className="text-ink">
            {data ? (
              <>
                <span className="font-display text-2xl italic text-gold-deep">{data.total}</span> commits in the last 14 days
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
          className="inline-flex items-center py-3 -my-3 text-sm underline decoration-gold decoration-2 underline-offset-4"
        >
          @{user}
        </a>
      </div>

      <div className="mt-5 flex h-16 items-end gap-1.5" role="img" aria-label="Commits per day for the last 14 days">
        {(data?.days ?? Array.from({ length: 14 }, (_, i) => ({ date: String(i), count: 0 }))).map((d) => (
          <div
            key={d.date}
            title={`${d.date}: ${d.count} commits`}
            className={`flex-1 rounded-sm ${d.count ? "bg-gold" : "bg-mist"}`}
            style={{ height: `${d.count ? Math.max(14, (d.count / max) * 100) : 8}%` }}
          />
        ))}
      </div>

      {data?.latest && (
        <p className="mt-4 truncate text-sm text-slate">
          Latest: <span className="text-ink">{data.latest.message}</span> in {data.latest.repo}
        </p>
      )}
    </div>
  );
}
