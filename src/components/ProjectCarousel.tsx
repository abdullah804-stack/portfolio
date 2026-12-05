"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Gallery for app screens. Slides with the arrow buttons, the dots or a swipe.
 * With a single screen it renders one image and no controls.
 */
export default function ProjectCarousel({
  name,
  images,
}: {
  name: string;
  images: string[];
}) {
  const [index, setIndex] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);

  if (images.length === 0) return null;

  const multiple = images.length > 1;
  const go = (step: number) =>
    setIndex((i) => (i + step + images.length) % images.length);

  return (
    <div>
      <div
        className="relative mx-auto aspect-square w-full max-w-3xl overflow-hidden rounded-[24px] border border-mist bg-white shadow-lift"
        onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX === null) return;
          const dx = e.changedTouches[0].clientX - touchX;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          setTouchX(null);
        }}
      >
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${name} screen ${i + 1}`}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className={`object-cover transition-opacity duration-300 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            priority={i === 0}
          />
        ))}

        {multiple && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screen"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-mist bg-white/90 text-ink shadow-lift transition hover:border-gold"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screen"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-mist bg-white/90 text-ink shadow-lift transition hover:border-gold"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>

      {multiple && (
        <div className="mt-5 flex justify-center gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to screen ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-gold-deep" : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
