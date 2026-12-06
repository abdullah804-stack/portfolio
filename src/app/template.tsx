"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Page transition: a black panel with a silver edge lifts off the viewport
 * while the new page fades up out of a slight blur.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <>
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[60] origin-bottom bg-ink"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            />
          </motion.div>
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-x-0 top-0 z-[59] h-[2px] origin-left bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55)_38%,rgba(91,140,255,0.85)_54%,rgba(255,255,255,0.5)_72%,transparent)]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
        </>
      )}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.6, delay: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
