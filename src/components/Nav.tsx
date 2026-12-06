"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/chat", label: "AI chat" },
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
        className="glass-silver relative mx-auto w-full max-w-[430px] rounded-[22px] p-1.5 sm:max-w-[500px] sm:p-2"
      >
        <motion.span
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-8 top-0 h-px origin-left bg-gradient-to-r from-transparent via-accent/70 to-transparent"
        />

        <nav aria-label="Main" className="flex items-center justify-between gap-1">
          {links.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex-1 rounded-[16px] px-2 py-2.5 text-center text-[12.5px] font-medium transition-colors sm:text-[13px] ${
                  active ? "text-pearl" : "text-ink/60 hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dock-pill"
                    className="absolute inset-0 rounded-[16px] bg-ink shadow-[0_12px_26px_-16px_rgba(0,0,0,0.95),inset_0_-1px_0_rgba(91,140,255,0.6)]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{label}</span>
              </Link>
            );
          })}
        </nav>
      </motion.div>
    </header>
  );
}
