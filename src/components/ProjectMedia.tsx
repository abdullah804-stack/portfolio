"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Card video: plays on hover (desktop) or while scrolled into view (touch).
 * Posters and videos are contained, never cropped. With no video the poster is
 * shown; with neither, a monogram placeholder stays visible.
 */
export default function ProjectMedia({
  name,
  video,
  poster,
  autoPlayInView = true,
  controls = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
}: {
  name: string;
  video?: string;
  poster?: string;
  autoPlayInView?: boolean;
  controls?: boolean;
  sizes?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(!video);
  const showPoster = Boolean(poster) && (!video || failed);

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
      className="relative h-full w-full overflow-hidden bg-graphite"
      onMouseEnter={() => !controls && ref.current?.play().catch(() => {})}
      onMouseLeave={() => {
        if (!controls && ref.current) {
          ref.current.pause();
          ref.current.currentTime = 0;
        }
      }}
    >
      {!showPoster && !video && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-[7rem] font-semibold leading-none tracking-[-0.04em] text-white/10">
            {name.charAt(0)}
          </span>
        </div>
      )}

      {showPoster && (
        <Image
          src={poster!}
          alt={`${name} preview`}
          fill
          sizes={sizes}
          className="object-contain"
          priority={controls}
        />
      )}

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
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}
    </div>
  );
}
