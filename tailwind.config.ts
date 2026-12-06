import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0C",
        coal: "#101012",
        graphite: "#131315",
        raised: "#1A1A1D",
        pearl: "#F4F1EA",
        silver: "#CFCBC3",
        chrome: "#A3A09A",
        slate: "#A3A09A",
        line: "rgba(255,255,255,0.08)",
        // The single accent: acid lime, used only as fine detail.
        accent: "#C6F432",
        "accent-ink": "#0B0B0C",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1280px",
      },
      borderRadius: {
        card: "20px",
        media: "14px",
        frame: "28px",
      },
      boxShadow: {
        card: "0 24px 60px -30px rgba(0,0,0,0.8)",
        accent: "0 0 60px -30px rgba(198,244,50,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
