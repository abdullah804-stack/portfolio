import type { Metadata } from "next";
import Image from "next/image";
import ChatPanel from "@/components/ChatPanel";

export const metadata: Metadata = { title: "AI chat" };

export default function ChatPage() {
  return (
    <div className="relative -mb-[120px] h-[100dvh] overflow-hidden md:-mb-[132px]">
      <div aria-hidden className="aurora pointer-events-none fixed inset-0 -z-10" />

      <div className="mx-auto grid h-full w-full max-w-[1560px] grid-cols-1 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)]">
        {/* Left: just the photo, fixed for as long as the page is open. */}
        <aside className="relative hidden overflow-hidden lg:block">
          <div
            aria-hidden
            className="glow-breathe pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(45,156,255,0.22),transparent_72%)] blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 bottom-0 h-40 rounded-[100%] bg-[radial-gradient(closest-side,rgba(45,156,255,0.28),transparent)] blur-2xl"
          />
          <div className="absolute inset-x-0 bottom-[96px] top-0">
            <Image
              src="/me.png"
              alt="Muhammad Abdullah"
              fill
              priority
              sizes="(min-width: 1280px) 640px, 42vw"
              className="object-contain object-bottom"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink via-ink/60 to-transparent"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
          />
        </aside>

        {/* Right: the conversation scrolls here, never moving the photo. */}
        <div className="min-h-0">
          <ChatPanel mode="page" />
        </div>
      </div>
    </div>
  );
}
