"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";

export default function TopBar() {
  const pathname = usePathname();
  const quick = pathname === "/quick";

  return (
    <header className="no-print sticky top-0 z-40 flex items-center justify-between px-5 py-4 md:px-10">
      <Link
        href="/"
        aria-label={`${profile.name}, home`}
        className="flex h-11 items-center font-display text-2xl italic tracking-tight text-ink"
      >
        MA
      </Link>

      <Link
        href={quick ? "/" : "/quick"}
        role="switch"
        aria-checked={quick}
        aria-label="Quick view"
        className="group flex items-center gap-3 rounded-full border border-mist bg-white/80 py-2.5 pl-4 pr-2 text-sm text-ink backdrop-blur transition hover:border-gold"
      >
        <span>{quick ? "Full site" : "Quick view"}</span>
        <span
          className={`relative h-6 w-11 rounded-full transition-colors ${
            quick ? "bg-gold" : "bg-mist"
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
              quick ? "left-[22px]" : "left-0.5"
            }`}
          />
        </span>
      </Link>
    </header>
  );
}
