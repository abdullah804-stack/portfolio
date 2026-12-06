import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Nav from "@/components/Nav";
import ChatWidget from "@/components/ChatWidget";
import { profile } from "@/data/profile";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-display",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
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
  themeColor: "#0B0B0C",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-[-30rem] h-[48rem] w-[82rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(198,244,50,0.06),transparent)]" />
        </div>

        <MotionConfig reducedMotion="user">
          <Nav />
          <main className="pb-[96px] md:pb-[112px]">{children}</main>
          <ChatWidget />
        </MotionConfig>
      </body>
    </html>
  );
}
