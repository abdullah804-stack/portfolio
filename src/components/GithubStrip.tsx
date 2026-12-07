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
    <div className="glass rounded-[20px] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-silver">
            <GithubIcon />
          </span>
          <p className="text-silver/75">
            {data ? (
              <>
                <span className="nums font-mono text-2xl text-white">{data.total}</span> commits in the
                last 14 days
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
          className="link-neon font-mono text-[12px] text-chrome"
        >
          @{user}
        </a>
      </div>

      <div className="mt-6 flex h-16 items-end gap-1.5" role="img" aria-label="Commits per day for the last 14 days">
        {(data?.days ?? Array.from({ length: 14 }, (_, i) => ({ date: String(i), count: 0 }))).map((d) => (
          <div
            key={d.date}
            title={`${d.date}: ${d.count} commits`}
            className={`flex-1 rounded-sm transition-colors duration-300 hover:bg-neon ${
              d.count ? "bg-white/80" : "bg-white/10"
            }`}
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
