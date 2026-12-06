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
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative mx-auto w-full max-w-[430px] overflow-hidden rounded-full p-1.5 sm:max-w-[500px]"
      >
        <motion.span
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-8 top-0 h-px origin-left bg-accent"
        />

        <nav aria-label="Main" className="flex items-center justify-between gap-1">
          {links.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`relative flex-1 rounded-full px-2 py-2.5 text-center text-[13px] font-medium transition-colors duration-200 ${
                  active ? "text-accent-ink" : "text-chrome hover:text-pearl"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dock-pill"
                    className="absolute inset-0 rounded-full bg-accent"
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
