import type { Metadata } from "next";
import ChatPanel from "@/components/ChatPanel";
import { DownloadIcon } from "@/components/icons";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: "AI chat" };

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 md:px-10">
      <div className="flex h-[calc(100dvh-14rem)] min-h-[420px] flex-col overflow-hidden rounded-[24px] border border-mist bg-pearl shadow-lift md:h-[calc(100dvh-12rem)]">
        <ChatPanel className="flex-1" />
      </div>
      <p className="mt-4 text-center">
        <a
          href={profile.cvUrl}
          download
          className="inline-flex items-center gap-2 py-3 -my-3 text-sm text-ink underline decoration-gold decoration-2 underline-offset-4"
        >
          <DownloadIcon /> Download CV
        </a>
      </p>
    </div>
  );
}
