import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06070A",
        coal: "#0A0C11",
        graphite: "#101319",
        pearl: "#F3F5F8",
        silver: "#C7CED8",
        chrome: "#8B94A1",
        slate: "#8B94A1",
        line: "rgba(255,255,255,0.10)",
        // Single cool accent used only as fine detailing across the silver/black system.
        accent: "#5B8CFF",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1280px",
      },
      boxShadow: {
        glass:
          "inset 0 1px 0 rgba(255,255,255,0.10), 0 40px 90px -55px rgba(0,0,0,0.95)",
        lift: "0 30px 70px -35px rgba(0,0,0,0.9)",
        glow: "0 0 80px -20px rgba(255,255,255,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
