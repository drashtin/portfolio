import type { Config } from "tailwindcss";

/** Reads a CSS custom property holding `R G B` channels, alpha-modifier aware. */
const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/sections/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        /** Page canvas — pure white. */
        background: token("--background"),
        /** Tinted panel behind cards and rails. */
        surface: token("--surface"),
        /** Raised card surface. */
        card: token("--card"),
        /** Quiet fill for meters, tracks and hover states. */
        subtle: token("--subtle"),
        foreground: token("--foreground"),
        muted: token("--muted"),
        border: token("--border"),
        accent: {
          DEFAULT: token("--accent"),
          foreground: token("--accent-foreground"),
          soft: token("--accent-soft"),
        },
        secondary: {
          DEFAULT: token("--secondary"),
          foreground: token("--secondary-foreground"),
          soft: token("--secondary-soft"),
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "1rem",
        xl: "1.5rem",
        "2xl": "2rem",
      },
      boxShadow: {
        /** Resting elevation for cards on a light canvas. */
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 10px 30px -18px rgba(15, 23, 42, 0.25)",
        /** Hover elevation — lifts without muddying the white. */
        lift: "0 2px 4px rgba(15, 23, 42, 0.04), 0 24px 48px -24px rgba(15, 23, 42, 0.3)",
        /** Tinted lift used by accent buttons and highlighted cards. */
        glow: "0 10px 30px -12px rgba(3, 105, 161, 0.4)",
        "glow-violet": "0 10px 30px -12px rgba(124, 58, 237, 0.45)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
        "radial-accent":
          "radial-gradient(circle at center, rgba(56,189,248,0.10), transparent 70%)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "50%": { transform: "translateY(-24px) translateX(10px)" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.6" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.8s ease forwards",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "gradient-x": "gradient-x 8s ease infinite",
        "spin-slow": "spin-slow 22s linear infinite",
        shimmer: "shimmer 2.5s infinite",
        "pulse-ring": "pulse-ring 2.5s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
