"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { BriefcaseIcon, ChatIcon, CloseIcon, HomeIcon, UserIcon } from "./icons";

const links = [
  { href: "/", label: "Home", Icon: HomeIcon },
  { href: "/projects", label: "Work", Icon: BriefcaseIcon },
  { href: "/about", label: "About", Icon: UserIcon },
  { href: "/chat", label: "AI chat", Icon: ChatIcon },
];

/** Fan angles in degrees, counter-clockwise from +x. */
const ANGLES = [160, 120, 60, 20];
const RADIUS = 96;

const isActiveHref = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLButtonElement>(null);
  const intent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hovering = useRef(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const offset = useTransform(progress, (v) => 1 - v);

  const current = links.find((l) => isActiveHref(pathname, l.href)) ?? links[0];

  // Close on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Outside click and Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        hub.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // First visit per session on the homepage: open briefly as a hint.
  useEffect(() => {
    if (pathname !== "/") return;
    try {
      if (sessionStorage.getItem("nav-hint-seen")) return;
      sessionStorage.setItem("nav-hint-seen", "1");
    } catch {
      return;
    }
    const show = setTimeout(() => setOpen(true), 900);
    const hide = setTimeout(() => {
      if (!hovering.current) setOpen(false);
    }, 3300);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [pathname]);

  const openSoon = () => {
    if (intent.current) clearTimeout(intent.current);
    intent.current = setTimeout(() => setOpen(true), 120);
  };
  const cancelSoon = () => {
    if (intent.current) {
      clearTimeout(intent.current);
      intent.current = null;
    }
  };
  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  /** Grace period so the pointer can cross the gap between hub and links. */
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 320);
  };

  useEffect(
    () => () => {
      cancelClose();
      if (intent.current) clearTimeout(intent.current);
    },
    [],
  );

  return (
    <header className="no-print fixed inset-x-0 bottom-0 z-50 flex justify-center pb-[max(env(safe-area-inset-bottom),20px)]">
      <div
        ref={root}
        className="relative h-16 w-16 md:h-[72px] md:w-[72px]"
        onPointerEnter={() => {
          hovering.current = true;
          cancelClose();
        }}
        onPointerLeave={() => {
          hovering.current = false;
          cancelSoon();
          closeSoon();
        }}
      >
        <button
          ref={hub}
          type="button"
          aria-expanded={open}
          aria-controls="nav-fan"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") openSoon();
          }}
          onFocus={openSoon}
          onClick={() => {
            cancelSoon();
            cancelClose();
            setOpen((v) => !v);
          }}
          className="glass neon-hover relative flex h-full w-full items-center justify-center rounded-full text-white"
        >
          <span aria-hidden className="pointer-events-none absolute inset-0">
            <svg viewBox="0 0 72 72" className="h-full w-full -rotate-90">
              <circle cx="36" cy="36" r="33" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
              <motion.circle
                cx="36"
                cy="36"
                r="33"
                fill="none"
                stroke="#2D9CFF"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                style={{ strokeDashoffset: offset }}
              />
            </svg>
          </span>
          <span
            aria-hidden
            className="ring-spin pointer-events-none absolute inset-1 rounded-full border border-transparent border-t-neon-soft/70"
          />
          <span className="relative">
            {open ? <CloseIcon /> : <current.Icon />}
          </span>
          {!open && (
            <span
              aria-hidden
              className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-neon"
            />
          )}
        </button>

        <nav
          id="nav-fan"
          aria-label="Main"
          className="absolute left-1/2 top-1/2"
          onPointerEnter={cancelClose}
        >
          {links.map(({ href, label, Icon }, i) => {
            const active = isActiveHref(pathname, href);
            const rad = (ANGLES[i] * Math.PI) / 180;
            const x = Math.cos(rad) * RADIUS;
            const y = -Math.sin(rad) * RADIUS;
            return (
              <motion.div
                key={href}
                initial={false}
                animate={open ? { x, y, opacity: 1, scale: 1 } : { x: 0, y: 0, opacity: 0, scale: 0.6 }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 28,
                  delay: open ? i * 0.04 : 0,
                }}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  marginLeft: -30,
                  marginTop: -30,
                  visibility: open ? "visible" : "hidden",
                }}
                className="pointer-events-auto"
              >
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  tabIndex={open ? 0 : -1}
                  aria-hidden={!open}
                  className={`glass group flex h-[60px] w-[60px] flex-col items-center justify-center gap-0.5 rounded-full text-white transition-colors duration-200 ${
                    active ? "border-neon/70" : ""
                  } hover:border-neon/60 hover:text-neon-soft hover:shadow-neon`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  <span className="font-mono text-[12px] leading-none tracking-[-0.01em]">{label}</span>
                  {active && (
                    <span aria-hidden className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-neon" />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
