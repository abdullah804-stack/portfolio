"use client";

import { useEffect, useState } from "react";

type StatusMap = Record<string, boolean>;

// One request shared by every badge on the page.
let pending: Promise<StatusMap> | null = null;

function loadStatus(): Promise<StatusMap> {
  if (!pending) {
    pending = fetch("/api/status")
      .then((r) => (r.ok ? r.json() : { status: {} }))
      .then((j) => j.status as StatusMap)
      .catch(() => ({}));
  }
  return pending;
}

export default function StatusBadge({
  slug,
  hasLive,
  kind,
}: {
  slug: string;
  hasLive: boolean;
  kind: "web" | "mobile";
}) {
  const [state, setState] = useState<"loading" | "live" | "down">("loading");

  useEffect(() => {
    if (!hasLive) return;
    let on = true;
    loadStatus().then((m) => {
      if (on) setState(m[slug] ? "live" : "down");
    });
    return () => {
      on = false;
    };
  }, [slug, hasLive]);

  const shell =
    "glass inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono text-[12px] text-silver";

  if (!hasLive) {
    return <span className={shell}>{kind === "mobile" ? "Mobile app" : "Coming online"}</span>;
  }

  const dot =
    state === "live" ? "bg-accent" : state === "down" ? "bg-amber-400" : "bg-white/30";
  const label = state === "live" ? "Live" : state === "down" ? "Offline" : "Checking";

  return (
    <span className={shell} aria-live="polite">
      <span className="relative flex h-1.5 w-1.5">
        {state === "live" && <span className="ping-soft absolute inset-0 rounded-full bg-accent" />}
        <span className={`relative h-1.5 w-1.5 rounded-full ${dot}`} />
      </span>
      {label}
    </span>
  );
}
