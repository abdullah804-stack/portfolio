"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Card video: plays on hover (desktop) or while scrolled into view (touch).
 * If the video file is missing, a monogram placeholder stays visible.
 */
export default function ProjectMedia({
  name,
  video,
  poster,
  autoPlayInView = true,
  controls = false,
}: {
  name: string;
  video?: string;
  poster?: string;
  autoPlayInView?: boolean;
  controls?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(!video);

  useEffect(() => {
    const el = ref.current;
    if (!el || controls || !autoPlayInView) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [controls, autoPlayInView, failed]);

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-white via-gold-soft/60 to-[#d9bd88]/70"
      onMouseEnter={() => !controls && ref.current?.play().catch(() => {})}
      onMouseLeave={() => {
        if (!controls && ref.current) {
          ref.current.pause();
          ref.current.currentTime = 0;
        }
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[7rem] italic leading-none text-gold-deep/30">
          {name.charAt(0)}
        </span>
      </div>
      {video && !failed && (
        <video
          ref={ref}
          src={video}
          poster={poster}
          muted={!controls}
          loop={!controls}
          controls={controls}
          playsInline
          preload={controls ? "metadata" : "none"}
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
