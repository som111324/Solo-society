import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        sand: "var(--color-sand)",
        mint: "var(--color-mint)",
        text: "var(--color-text)",
        muted: "var(--color-muted)",
        honey: "var(--color-honey)",
        "honey-hover": "var(--color-honey-hover)",
        terracotta: "var(--color-terracotta)",
        "terracotta-dark": "var(--color-terracotta-dark)",
        teal: "var(--color-teal)",
        "teal-dark": "var(--color-teal-dark)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 40px rgba(85, 54, 29, 0.09)",
      },
      borderRadius: { card: "24px" },
    },
  },
  plugins: [],
};

export default config;
