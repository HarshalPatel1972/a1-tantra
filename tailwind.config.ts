import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--color-cream)",
        "deep-brown": "var(--color-deep-brown)",
        "accent-red": "var(--color-accent-red)",
        "soft-gold": "var(--color-soft-gold)",
        "brand-blue": "var(--color-brand-blue)",
        "azure-pulse": "var(--color-azure-pulse)",
        "surface-card": "var(--color-surface-card)",
        "surface-input": "var(--color-surface-input)",
        "surface-nav": "var(--color-surface-nav)",
        "surface-hover": "var(--color-surface-hover)",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        nav: ["var(--font-inter)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        title: ["var(--font-playfair)", "Georgia", "serif"],
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        logo: ['"Vegawanty"', "system-ui", "sans-serif"],
        vegawanty: ['"Vegawanty"', "system-ui", "sans-serif"],
      },
      spacing: {
        "128": "32rem",
        "144": "36rem",
      },
      typography: {
        DEFAULT: {
          css: {
            color: "var(--color-deep-brown)",
            "--tw-prose-body": "var(--color-deep-brown)",
            "--tw-prose-headings": "var(--color-deep-brown)",
            "--tw-prose-bold": "var(--color-deep-brown)",
            "--tw-prose-links": "var(--color-accent-red)",
            "--tw-prose-counters": "var(--color-deep-brown)",
            "--tw-prose-bullets": "var(--color-deep-brown)",
            a: {
              color: "var(--color-accent-red)",
              "&:hover": {
                color: "var(--color-accent-red)",
              },
            },
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
