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

  if (!hasLive) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[13px] text-slate backdrop-blur">
        {kind === "mobile" ? "Mobile app" : "Coming online"}
      </span>
    );
  }

  const dot =
    state === "live" ? "bg-emerald-500" : state === "down" ? "bg-amber-500" : "bg-slate/40";
  const label = state === "live" ? "Live" : state === "down" ? "Offline" : "Checking";

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[13px] text-ink backdrop-blur"
      aria-live="polite"
    >
      <span className="relative flex h-2 w-2">
        {state === "live" && <span className="ping-soft absolute inset-0 rounded-full bg-emerald-500" />}
        <span className={`relative h-2 w-2 rounded-full ${dot}`} />
      </span>
      {label}
    </span>
  );
}
