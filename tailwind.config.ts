import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F6EDDD",
          50: "#FBF6EC",
          100: "#F8F1E2",
          200: "#F4EAD4",
          300: "#EFE0C0",
          400: "#E6D2A9",
        },
        ink: {
          DEFAULT: "#1A1F1A",
          soft: "#2B3328",
          muted: "#525A50",
          subtle: "#7C8479",
        },
        forest: {
          DEFAULT: "#1F3A2B",
          50: "#E8EFE9",
          100: "#C9D8CC",
          200: "#9BB3A1",
          300: "#6E8E78",
          400: "#446851",
          500: "#2F4A3A",
          600: "#1F3A2B",
          700: "#16291F",
          800: "#0F1D16",
        },
        moss: "#4A6B53",
        sage: "#A8B89C",
        clay: "#B86A4B",
        helpline: "#C4452D",
        cream: "#FBF6EC",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        ultratight: "-0.05em",
      },
      animation: {
        "fade-up": "fadeUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in": "fadeIn 1.2s ease-out forwards",
        "marquee": "marquee 40s linear infinite",
        "drift": "drift 18s ease-in-out infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(20px, -30px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
