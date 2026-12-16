import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        /* Phones held sideways */
        phonewide: { raw: "(min-width: 560px) and (max-width: 1023px) and (max-height: 500px)" },
      },
      colors: {
        bt: {
          /* Logo theme */
          ink: "#232B2B",
          "ink-2": "#99AFBD",
          paper: "#F8F9FA",
          sand: "#E8EEF1",
          card: "#FFFFFF",
          body: "#4A5555",
          muted: "#6B7575",
          accent: "#99AFBD",
          "accent-hover": "#7A96A8",
          "accent-ink": "#5A717F",
          line: "#D5DEE3",
          rose: "#99AFBD",
          "rose-hover": "#7A96A8",
          lavender: "#C5D3DB",
          "lavender-muted": "#8A9AA3",
          "cta-text": "#D5DEE3",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        heading: ['"Lora"', "Georgia", "serif"],
      },
      fontSize: {
        "bt-body": ["1.0625rem", { lineHeight: "1.7" }],
        "bt-large": ["1.15rem", { lineHeight: "1.65" }],
        "bt-small": ["0.9375rem", { lineHeight: "1.65" }],
        "bt-h1": [
          "clamp(2.5rem, 6vw, 4rem)",
          { lineHeight: "1.12", letterSpacing: "-0.015em" },
        ],
        "bt-h2": [
          "clamp(1.75rem, 3.6vw, 2.5rem)",
          { lineHeight: "1.18", letterSpacing: "-0.015em" },
        ],
        "bt-h3": [
          "clamp(1.25rem, 2.2vw, 1.5rem)",
          { lineHeight: "1.25", letterSpacing: "-0.01em" },
        ],
      },
      maxWidth: {
        content: "1140px",
      },
      borderRadius: {
        brand: "14px",
        card: "14px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(35, 43, 43, 0.05), 0 10px 30px rgba(35, 43, 43, 0.06)",
        card: "0 1px 2px rgba(35, 43, 43, 0.05), 0 10px 30px rgba(35, 43, 43, 0.06)",
        lift: "0 4px 18px rgba(35, 43, 43, 0.28)",
        "hero-offset": "1.6rem -1.6rem -1.6rem 1.6rem",
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(1.25rem)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.8s ease-out both",
        "scale-in": "scale-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        marquee: "marquee 40s linear infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
