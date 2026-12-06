"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ChatPanel from "./ChatPanel";
import { CloseIcon, SparkIcon } from "./icons";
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
            className="fixed inset-0 z-[70] flex flex-col bg-ink md:inset-auto md:bottom-24 md:right-6 md:h-[600px] md:w-[400px] md:overflow-hidden md:rounded-[26px] md:border md:border-white/15 md:shadow-lift"
          >
            <header className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.04] px-5 py-4">
              <div>
                <p className="font-display text-xl text-pearl">
                  Ask about {profile.name.split(" ")[1]}
                </p>
                <p className="font-mono text-[10px] text-chrome">trained on his CV and projects</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-silver transition hover:bg-white/10 hover:text-pearl"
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
          className="glass fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full text-pearl shadow-lift transition hover:scale-105 hover:border-white/30 md:bottom-6 md:right-6"
        >
          <SparkIcon className="h-6 w-6" />
        </motion.button>
      )}
    </div>
  );
}
