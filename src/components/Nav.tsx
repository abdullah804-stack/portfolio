"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/data/profile";
import { MailIcon } from "./icons";

const links = [
  { href: "/", label: "Home", short: "Home" },
  { href: "/projects", label: "Work", short: "Work" },
  { href: "/about", label: "About", short: "About" },
  { href: "/chat", label: "AI chat", short: "Chat" },
];

export default function Nav() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="no-print fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(env(safe-area-inset-bottom),0.75rem)]">
      <motion.div
        initial={{ y: 96, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.35, type: "spring", stiffness: 210, damping: 24 }}
        className="glass-silver relative mx-auto flex w-full max-w-[760px] items-center gap-1.5 rounded-[26px] p-2 sm:gap-2.5 sm:p-2.5"
      >
        <motion.span
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-8 top-0 h-px origin-left bg-gradient-to-r from-transparent via-ink/45 to-transparent"
        />

        <Link
          href="/"
          aria-label={`${profile.name}, home`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[15px] bg-ink font-display text-base italic text-pearl transition duration-300 hover:bg-[#141821] sm:h-11 sm:w-11 sm:text-lg"
        >
          MA
        </Link>

        <nav aria-label="Main" className="flex flex-1 items-center justify-center gap-0.5 sm:gap-1">
          {links.map(({ href, label, short }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-[17px] px-2.5 py-2.5 text-[13px] font-medium transition-colors sm:px-5 sm:text-sm ${
                  active ? "text-pearl" : "text-ink/60 hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dock-pill"
                    className="absolute inset-0 rounded-[17px] bg-ink shadow-[0_12px_26px_-16px_rgba(0,0,0,0.95)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <a
          href={`mailto:${profile.email}`}
          className="hidden shrink-0 items-center gap-2 rounded-[17px] bg-ink px-5 py-2.5 text-sm font-medium text-pearl transition duration-300 hover:bg-[#141821] sm:inline-flex"
        >
          Let&apos;s talk
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email Abdullah"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[15px] bg-ink text-pearl sm:hidden"
        >
          <MailIcon className="h-4 w-4" />
        </a>
      </motion.div>
    </header>
  );
}
