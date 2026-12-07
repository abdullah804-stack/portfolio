"use client";

import Image from "next/image";

/**
 * Abdullah's photo as a circular avatar: dark radial base, thin glass ring and
 * a neon online dot. Decorative, so the alt text is empty everywhere it is used
 * next to a real label.
 */
export default function MeAvatar({
  size = 40,
  className = "",
  online = true,
}: {
  size?: number;
  className?: string;
  online?: boolean;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_20%,rgba(45,156,255,0.35),rgba(5,6,8,0.95)_72%)]"
      />
      <Image
        src="/me-avatar.png"
        alt=""
        width={size * 2}
        height={size * 2}
        className="relative h-full w-full rounded-full object-cover"
      />
      <span aria-hidden className="absolute inset-0 rounded-full ring-1 ring-white/25" />
      {online && (
        <span
          aria-hidden
          className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-neon"
        />
      )}
    </span>
  );
}
