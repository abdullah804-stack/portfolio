import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import ChatWidget from "@/components/ChatWidget";
import { profile } from "@/data/profile";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  style: ["normal", "italic"],
  display: "swap",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${profile.name}, ${profile.title}`, template: `%s | ${profile.name}` },
  description: profile.line,
  openGraph: {
    title: `${profile.name}, ${profile.title}`,
    description: profile.line,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F7F9",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-dvh">
        <TopBar />
        <main className="pb-32 md:pb-28">{children}</main>
        <BottomNav />
        <ChatWidget />
      </body>
    </html>
  );
}
