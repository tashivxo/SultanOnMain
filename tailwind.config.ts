import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg:       "var(--color-bg-base)",
          surface:  "var(--color-bg-surface)",
          elevated: "var(--color-bg-elevated)",
          gold:     "var(--color-gold-500)",
          "gold-l": "var(--color-gold-300)",
          "gold-d": "var(--color-gold-700)",
          burgundy: "var(--color-burgundy)",
          "burgundy-l": "var(--color-burgundy-l)",
          cream:    "var(--color-cream)",
          muted:    "var(--color-cream-muted)",
          border:   "var(--color-border)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body:    ["var(--font-body)"],
        accent:  ["var(--font-accent)"],
      },
      boxShadow: {
        sm:   "var(--shadow-sm)",
        md:   "var(--shadow-md)",
        lg:   "var(--shadow-lg)",
        gold: "var(--shadow-gold)",
        card: "var(--shadow-card)",
      },
      borderRadius: {
        sm:   "var(--radius-sm)",
        md:   "var(--radius-md)",
        lg:   "var(--radius-lg)",
        xl:   "var(--radius-xl)",
        full: "var(--radius-full)",
      },
      transitionDuration: {
        fast:   "var(--duration-fast)",
        base:   "var(--duration-base)",
        slow:   "var(--duration-slow)",
        slower: "var(--duration-slower)",
      },
      letterSpacing: {
        tight:   "var(--tracking-tight)",
        normal:  "var(--tracking-normal)",
        wide:    "var(--tracking-wide)",
        wider:   "var(--tracking-wider)",
        widest:  "var(--tracking-widest)",
      },
      lineHeight: {
        tight:   "var(--leading-tight)",
        snug:    "var(--leading-snug)",
        normal:  "var(--leading-normal)",
        relaxed: "var(--leading-relaxed)",
      },
      spacing: {
        1:  "var(--space-1)",
        2:  "var(--space-2)",
        3:  "var(--space-3)",
        4:  "var(--space-4)",
        5:  "var(--space-5)",
        6:  "var(--space-6)",
        8:  "var(--space-8)",
        10: "var(--space-10)",
        12: "var(--space-12)",
        16: "var(--space-16)",
        20: "var(--space-20)",
        24: "var(--space-24)",
        32: "var(--space-32)",
      },
      fontSize: {
        xs:   ["var(--text-xs)",  { lineHeight: "1.5" }],
        sm:   ["var(--text-sm)",  { lineHeight: "1.5" }],
        base: ["var(--text-base)",{ lineHeight: "var(--leading-normal)" }],
        lg:   ["var(--text-lg)",  { lineHeight: "var(--leading-normal)" }],
        xl:   ["var(--text-xl)",  { lineHeight: "var(--leading-snug)" }],
        "2xl":["var(--text-2xl)", { lineHeight: "var(--leading-snug)" }],
        "3xl":["var(--text-3xl)", { lineHeight: "var(--leading-tight)" }],
        "4xl":["var(--text-4xl)", { lineHeight: "var(--leading-tight)" }],
        "5xl":["var(--text-5xl)", { lineHeight: "var(--leading-tight)" }],
        "6xl":["var(--text-6xl)", { lineHeight: "var(--leading-tight)" }],
        "7xl":["var(--text-7xl)", { lineHeight: "var(--leading-tight)" }],
      },
    },
  },
  plugins: [],
};

export default config;
