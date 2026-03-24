import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── COLORS ──────────────────────────────────────────────────────────
      // To change the color scheme, update these values:
      //  • accent-400 / accent-500 = primary CTA / hover color
      //  • surface-* = card / section backgrounds
      //  • ink-* = text tones
      colors: {
        accent: {
          300: "#ffd580",
          400: "#ffb700",   // ← change this for a different accent color
          500: "#e6a400",
        },
        surface: {
          950: "#08080d",   // ← page background
          900: "#0f0f17",
          800: "#16161f",
          700: "#1e1e2a",
          600: "#262635",
        },
        ink: {
          50:  "#f5f5f0",   // ← primary text
          200: "#c8c8bc",
          400: "#8a8a80",
          600: "#555550",
        },
      },
      // ── FONTS ───────────────────────────────────────────────────────────
      fontFamily: {
        sans:  ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono:  ["var(--font-jetbrains)", "Menlo", "monospace"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      // ── ANIMATIONS ──────────────────────────────────────────────────────
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "blink": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0" },
        },
      },
      animation: {
        "fade-up":   "fade-up 0.6s ease forwards",
        "fade-in":   "fade-in 0.5s ease forwards",
        "blink":     "blink 1.1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
