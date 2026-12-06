"use client";

import { useCallback } from "react";

/** Writes the pointer position into --mx / --my on the hovered card. Mouse only. */
export function useSpotlight<T extends HTMLElement>() {
  return useCallback((event: React.PointerEvent<T>) => {
    if (event.pointerType !== "mouse") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, []);
}
