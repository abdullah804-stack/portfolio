"use client";

import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ChatPanel from "./ChatPanel";
import { CloseIcon } from "./icons";
import { profile } from "@/data/profile";

export default function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname === "/chat") return null;

  return (
    <div className="no-print">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Chat with Abdullah's AI assistant"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 32 }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink md:inset-auto md:bottom-[104px] md:right-6 md:h-[600px] md:w-[400px] md:overflow-hidden md:rounded-[26px] md:border md:border-white/15 md:shadow-lift"
          >
            <header className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.04] px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src="/bot.svg"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 rounded-full ring-1 ring-white/15"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-lg leading-none text-pearl">
                    {profile.name.split(" ")[1]}&apos;s AI
                  </p>
                  <p className="mt-1 truncate font-mono text-[10px] text-chrome">
                    trained on his CV and projects
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-silver transition hover:bg-white/10 hover:text-pearl"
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
          transition={{ delay: 1.6, type: "spring", stiffness: 260, damping: 18 }}
          onClick={() => setOpen(true)}
          aria-label="Open AI chat"
          className="group fixed bottom-[96px] right-4 z-50 h-14 w-14 rounded-full transition-transform duration-300 hover:scale-105 md:bottom-[108px] md:right-6 lg:bottom-6"
        >
          <span className="absolute inset-0 rounded-full bg-accent/25 blur-md transition-opacity duration-500 group-hover:opacity-100 md:opacity-70" />
          <span className="pointer-events-none absolute right-16 top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-white/[0.12] bg-black/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-silver opacity-0 backdrop-blur-xl transition-opacity duration-300 group-hover:opacity-100 md:block">
            ask my AI
          </span>
          <Image
            src="/bot.svg"
            alt=""
            width={56}
            height={56}
            className="relative h-14 w-14 rounded-full shadow-[0_20px_40px_-20px_rgba(0,0,0,1)] ring-1 ring-white/20"
          />
          <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" />
        </motion.button>
      )}
    </div>
  );
}
