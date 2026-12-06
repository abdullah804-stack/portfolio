"use client";

import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ChatPanel from "./ChatPanel";
import { CloseIcon } from "./icons";
import { profile } from "@/data/profile";

export default function ChatWidget() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  if (pathname === "/chat") return null;

  return (
    <div className="no-print">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Chat with Abdullah's AI assistant"
            initial={{ opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink md:inset-auto md:bottom-[104px] md:right-6 md:h-[600px] md:w-[400px] md:overflow-hidden md:rounded-card md:border md:border-line md:bg-graphite"
          >
            <header className="flex items-center justify-between gap-3 border-b border-line bg-coal px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src="/bot.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-full ring-1 ring-line"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-semibold leading-none text-pearl">
                    {profile.name.split(" ")[1]}&apos;s AI
                  </p>
                  <p className="mt-1 truncate font-mono text-[12px] text-chrome">
                    trained on his CV and projects
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-silver transition-colors duration-200 hover:border-white/30 hover:text-pearl"
              >
                <CloseIcon />
              </button>
            </header>
            <ChatPanel className="flex-1" />
          </motion.section>
        )}
      </AnimatePresence>

      {!open && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setOpen(true)}
          aria-label="Open AI chat"
          className="group fixed bottom-[96px] right-4 z-50 h-14 w-14 rounded-full md:bottom-[108px] md:right-6 lg:bottom-6"
        >
          {/* One soft pulse on arrival, then static. */}
          {!reduce && (
            <motion.span
              aria-hidden
              initial={{ scale: 1, opacity: 0.45 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ delay: 1.6, duration: 1.4, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-accent"
            />
          )}
          <span className="glass pointer-events-none absolute right-16 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] text-silver opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
            ask my AI
          </span>
          <Image
            src="/bot.svg"
            alt=""
            width={56}
            height={56}
            className="relative h-14 w-14 rounded-full ring-1 ring-white/15"
          />
          <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-ink bg-accent" />
        </motion.button>
      )}
    </div>
  );
}
