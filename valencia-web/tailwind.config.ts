import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wine: {
          DEFAULT: "#6E0C1D",
          dark: "#460613",
          light: "#8C1B2E",
        },
        gold: {
          DEFAULT: "#C6A15B",
          light: "#E4CD97",
          dark: "#9C7C3E",
        },
        ivory: "#F6EFE4",
        charcoal: "#26221E",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      boxShadow: {
        card: "0 20px 40px -20px rgba(38, 34, 30, 0.35)",
      },
      backgroundImage: {
        "grain": "url('/images/grain.png')",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
