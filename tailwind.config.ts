import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-raised": "rgb(var(--surface-raised) / <alpha-value>)",
        "surface-mid": "rgb(var(--surface-mid) / <alpha-value>)",

        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-muted": "rgb(var(--ink-muted) / <alpha-value>)",
        "ink-faint": "rgb(var(--ink-faint) / <alpha-value>)",

        accent: "rgb(var(--accent) / <alpha-value>)",
        "accent-soft": "rgb(var(--accent-soft) / <alpha-value>)",
        "accent-ink": "rgb(var(--accent-ink) / <alpha-value>)",

        forest: {
          deep: "#0f2318",
          DEFAULT: "#1a3a2a",
          mid: "#244d37",
          muted: "#2e5e43",
          faint: "#3a6b50",
        },
        lime: {
          DEFAULT: "#4ade80",
          soft: "#86efac",
        },
        cream: {
          DEFAULT: "#f5f0e8",
          warm: "#ede8df",
          faint: "#c8c2b6",
          off: "#faf8f3",
        },
        charcoal: "#111810",
        "near-black": "#0a120e",
      },
      fontFamily: {
        display: ['"Instrument Serif"', "Georgia", "serif"],
        body: ['"Cabinet Grotesk"', '"DM Sans"', "system-ui", "sans-serif"],
        mono: ['ui-monospace', "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        hero: ["clamp(3rem, 0.5rem + 7vw, 8rem)", { lineHeight: "0.92" }],
        "display-xl": ["clamp(2.5rem, 1rem + 4vw, 5rem)", { lineHeight: "1" }],
        "display-lg": ["clamp(2rem, 1.2rem + 2.5vw, 3.5rem)", { lineHeight: "1.05" }],
        "display-md": ["clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)", { lineHeight: "1.1" }],
      },
      boxShadow: {
        neo: "4px 4px 0px rgb(var(--accent))",
        "neo-lg": "6px 6px 0px rgb(var(--accent))",
        "neo-sm": "2px 2px 0px rgb(var(--accent))",
      },
      borderColor: {
        rule: "var(--rule)",
        "rule-accent": "var(--rule-accent)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      maxWidth: {
        narrow: "640px",
        "content-default": "960px",
        "content-wide": "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
