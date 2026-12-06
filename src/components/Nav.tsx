"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/data/profile";
import { CloseIcon, DownloadIcon, MailIcon } from "./icons";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/chat", label: "AI chat" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/[0.08] bg-ink/70 backdrop-blur-2xl">
        <div className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between gap-6 px-4 md:px-8">
          <Link href="/" aria-label={`${profile.name}, home`} className="group flex min-w-0 items-center gap-3">
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] font-display text-lg italic transition group-hover:border-white/35">
              MA
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
            </span>
            <span className="hidden min-w-0 leading-tight sm:block">
              <span className="block truncate text-sm text-pearl">{profile.name}</span>
              <span className="block truncate font-mono text-[11px] text-chrome">
                {profile.title}
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1.5 md:flex">
            {links.map(({ href, label }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-5 py-2.5 text-sm transition-colors lg:px-6 ${
                    active ? "text-ink" : "text-silver/80 hover:text-pearl"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-pearl"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="hidden items-center gap-2 rounded-full bg-pearl px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white sm:inline-flex"
            >
              Let&apos;s talk
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-pearl md:hidden"
            >
              {open ? (
                <CloseIcon />
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                  <path d="M4 8h16M4 16h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="h-px origin-left bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-[77px] z-40 overflow-y-auto border-t border-white/[0.06] bg-ink/95 px-6 pb-16 pt-8 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    href={href}
                    className={`flex items-baseline justify-between border-b border-white/[0.07] py-5 ${
                      isActive(href) ? "text-pearl" : "text-silver/70"
                    }`}
                  >
                    <span className="font-display text-4xl">{label}</span>
                    <span className="font-mono text-xs text-chrome">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 grid gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary w-full">
                <MailIcon /> {profile.email}
              </a>
              <a href={profile.cvUrl} download className="btn btn-ghost w-full">
                <DownloadIcon /> Download CV
              </a>
            </div>

            <p className="mt-8 font-mono text-[11px] text-chrome">
              {profile.location} · open to work
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
