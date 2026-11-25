import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pearl: "#F6F7F9",
        ink: "#0F1D3A",
        gold: {
          DEFAULT: "#B8924F",
          deep: "#8E6C32",
          soft: "#EAD9B8",
        },
        mist: "#E3E7EE",
        slate: "#5B6679",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 1px 2px rgba(15,29,58,.04), 0 18px 40px -18px rgba(15,29,58,.22)",
      },
    },
  },
  plugins: [],
};

export default config;
