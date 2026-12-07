import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import ChatWidget from "@/components/ChatWidget";
import { profile } from "@/data/profile";

const display = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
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
  themeColor: "#050608",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-dvh">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-[-26rem] h-[42rem] w-[74rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(45,156,255,0.08),transparent)]" />
          <div className="absolute inset-0 grid-fade" />
        </div>

        <Nav />
        <main className="pb-[120px] md:pb-[132px]">{children}</main>
        <ChatWidget />
      </body>
    </html>
  );
}
