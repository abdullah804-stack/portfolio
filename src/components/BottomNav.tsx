"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { GridIcon, HomeIcon, SparkIcon, UserIcon } from "./icons";

const items = [
  { href: "/", label: "Home", Icon: HomeIcon, mobileOnly: true },
  { href: "/projects", label: "Projects", Icon: GridIcon },
  { href: "/about", label: "About", Icon: UserIcon },
  { href: "/chat", label: "AI chat", Icon: SparkIcon },
];

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav
      aria-label="Main"
      className="no-print safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-mist bg-white/90 backdrop-blur-xl md:inset-x-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:rounded-full md:border md:p-1.5 md:shadow-lift"
    >
      <ul className="flex items-stretch justify-around md:gap-1">
        {items.map(({ href, label, Icon, mobileOnly }) => {
          const active = isActive(href);
          return (
            <li key={href} className={mobileOnly ? "flex-1 md:hidden" : "flex-1"}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 px-4 py-2.5 text-[13px] transition-colors md:flex-row md:gap-2 md:rounded-full md:px-6 md:py-3 md:text-sm ${
                  active ? "text-white" : "text-slate hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-x-3 inset-y-1 -z-0 rounded-2xl bg-ink md:inset-0 md:rounded-full"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <Icon className="relative z-10 h-5 w-5" />
                <span className="relative z-10">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
