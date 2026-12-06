import type { Metadata } from "next";
import Image from "next/image";
import ChatPanel from "@/components/ChatPanel";
import { DownloadIcon } from "@/components/icons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "AI chat" };

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-8 pt-8 md:px-8">
      <header className="mb-6 flex items-center gap-4">
        <div className="relative shrink-0">
          <Image
            src="/bot.svg"
            alt="Abdullah's AI assistant"
            width={64}
            height={64}
            className="h-16 w-16 rounded-full ring-1 ring-line"
            priority
          />
          <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-ink bg-accent" />
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-mono text-[12px] text-chrome">
            <span className="relative flex h-1.5 w-1.5">
              <span className="ping-soft absolute inset-0 rounded-full bg-accent" />
              <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            assistant — online
          </p>
          <h1 className="mt-1 font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-pearl">
            Ask about Abdullah
          </h1>
        </div>
      </header>

      <p className="mb-6 max-w-lg text-[15px] leading-relaxed text-silver">
        Skills, projects, stack, education. Answers come from his CV and portfolio only.
      </p>

      <div className="card flex h-[calc(100dvh-21rem)] min-h-[420px] flex-col overflow-hidden rounded-card">
        <ChatPanel className="flex-1" />
      </div>

      <p className="mt-4 text-center">
        <a
          href={profile.cvUrl}
          download
          className="inline-flex items-center gap-2 py-3 font-mono text-[12px] text-chrome transition-colors hover:text-pearl"
        >
          <DownloadIcon /> Download CV
        </a>
      </p>
    </div>
  );
}
