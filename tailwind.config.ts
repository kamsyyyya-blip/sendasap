import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#090A0C",
        surface: "#121418",
        bone: "#F4F1EA",
        ember: "#FF6A2B",
        muted: "#8E8C86",
        border: "rgba(244, 241, 234, 0.12)",
        paper: "#F7F5F0",
        navy: {
          DEFAULT: "#0A1B2A",
          800: "#0F2638",
          700: "#153449",
          600: "#1C4259",
        },
        orange: {
          DEFAULT: "#F26A21",
          600: "#D95812",
          700: "#B84A0C",
          50: "#FFF1E8",
        },
        slate: "#5C6770",
        line: "#E6E2D9",
      },
      borderRadius: {
        md: "10px",
        xl: "18px",
      },
      fontFamily: {
        sans: [
          "Inter Variable",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Manrope Variable",
          "Manrope",
          "Inter Variable",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tighter: "-0.03em",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "soft-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.45" },
        },
      },
      animation: {
        "fade-up": "fade-up 420ms ease-out both",
        "soft-pulse": "soft-pulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
