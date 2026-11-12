// tailwind.config.ts
import { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  // Every hover: style only applies on devices that can hover, so taps never leave one stuck
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        canvas: token("canvas"),
        surface: token("surface"),
        raised: token("raised"),
        line: token("line"),
        rule: token("rule"),
        ink: token("ink"),
        muted: token("muted"),
        accent: token("accent"),
        signal: token("signal"),
        "on-accent": token("on-accent"),
        alert: token("alert"),
        dim: token("dim"),
      },
      fontFamily: {
        display: ["var(--font-body)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        poster: ["var(--font-poster)", "var(--font-body)", "sans-serif"],
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
