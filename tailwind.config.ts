import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050608",
        coal: "#0A0C11",
        graphite: "#101319",
        raised: "#161A22",
        pearl: "#FFFFFF",
        silver: "#B4BAC4",
        chrome: "#8E939C",
        slate: "#8E939C",
        line: "rgba(255,255,255,0.14)",
        // Neon blue is the third colour: interactions, glow and motion only.
        neon: "#2D9CFF",
        "neon-soft": "#7CC8FF",
        accent: "#2D9CFF",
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
      },
      boxShadow: {
        glass:
          "inset 0 1px 0 rgba(255,255,255,0.35), 0 30px 70px -45px rgba(0,0,0,0.95)",
        neon: "0 0 40px -12px rgba(45,156,255,0.6)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
