import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import ChatWidget from "@/components/ChatWidget";
import { profile } from "@/data/profile";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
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
  themeColor: "#06070A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-56 left-1/2 h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-white/[0.055] blur-[140px]" />
          <div className="absolute bottom-[-15%] right-[-12%] h-[520px] w-[520px] rounded-full bg-white/[0.04] blur-[130px]" />
          <div className="absolute inset-0 grid-fade" />
        </div>

        <Nav />
        <main className="pb-[96px] md:pb-[112px]">{children}</main>
        <ChatWidget />
      </body>
    </html>
  );
}
