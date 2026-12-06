import type { Metadata } from "next";
import ChatPanel from "@/components/ChatPanel";
import { DownloadIcon } from "@/components/icons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "AI chat" };

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 md:px-8">
      <header className="mb-6">
        <p className="font-mono text-[11px] text-chrome">assistant</p>
        <h1 className="mt-3 font-display text-4xl text-pearl md:text-5xl">Ask about Abdullah</h1>
        <p className="mt-3 max-w-lg text-silver/65">
          Skills, projects, stack, education. Answers come from his CV and portfolio only.
        </p>
      </header>

      <div className="glass flex h-[calc(100dvh-20rem)] min-h-[440px] flex-col overflow-hidden rounded-[26px] md:h-[calc(100dvh-19rem)]">
        <ChatPanel className="flex-1" />
      </div>

      <p className="mt-4 text-center">
        <a
          href={profile.cvUrl}
          download
          className="inline-flex items-center gap-2 py-3 font-mono text-[11px] text-chrome transition hover:text-pearl"
        >
          <DownloadIcon /> Download CV
        </a>
      </p>
    </div>
  );
}
