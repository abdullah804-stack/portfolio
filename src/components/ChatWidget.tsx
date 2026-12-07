"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ChatPanel from "./ChatPanel";
import MeAvatar from "./MeAvatar";
import { CloseIcon } from "./icons";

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
            aria-label="Ask Abdullah anything"
            initial={{ opacity: 0, y: 24, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass fixed inset-0 z-[70] flex flex-col rounded-none md:inset-auto md:bottom-[104px] md:right-6 md:h-[600px] md:w-[400px] md:overflow-hidden md:rounded-[22px]"
          >
            <header className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <MeAvatar size={38} />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-white">
                    Ask me anything
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[12px] text-chrome">
                    AI version of me
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-neon/60 hover:text-neon-soft"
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
          aria-label="Ask me anything"
          className="group fixed bottom-[96px] right-4 z-50 h-14 w-14 rounded-full md:bottom-[108px] md:right-6 lg:bottom-6"
        >
          {!reduce && (
            <motion.span
              aria-hidden
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.55, opacity: 0 }}
              transition={{ delay: 1.6, duration: 1.5, ease: "easeOut", repeat: Infinity, repeatDelay: 2.2 }}
              className="absolute inset-0 rounded-full border border-neon"
            />
          )}
          <span className="glass pointer-events-none absolute right-16 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
            ask me anything
          </span>
          <MeAvatar size={56} className="relative" />
        </motion.button>
      )}
    </div>
  );
}
