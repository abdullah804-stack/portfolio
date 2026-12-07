import type { Metadata } from "next";
import ChatPanel from "@/components/ChatPanel";

export const metadata: Metadata = { title: "AI chat" };

export default function ChatPage() {
  return (
    <div className="relative">
      <div aria-hidden className="aurora pointer-events-none fixed inset-0 -z-10" />
      <ChatPanel mode="page" />
    </div>
  );
}
