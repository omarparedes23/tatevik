import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50:  "#FAF6F3",
          100: "#F5EEE8",
          200: "#EDE1D4",
          300: "#DDD0BB",
          400: "#C9B99A",
          500: "#B5A07A",
        },
        brown: {
          300: "#C4A882",
          400: "#A8885C",
          500: "#8B7355",
          600: "#6E5A3E",
          700: "#54432C",
        },
        rose: {
          dust: "#C4A5A0",
          light: "#E8D5D2",
          pale:  "#F9EDEF",
          new:   "#E8C4C4",
        },
        pink: {
          soft:  "#F2D6D6",
          dusty: "#E8C4C4",
        },
        lavender: {
          DEFAULT: "#E3DDF2",
          light:   "#EEE9F8",
          dark:    "#C5BCDF",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light:   "#E8CE6A",
          dark:    "#B8941E",
        },
      },
      fontFamily: {
        serif:  ["Playfair Display", "Georgia", "serif"],
        sans:   ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.1" }],
        "display-lg": ["clamp(2rem, 4vw, 3.5rem)",  { lineHeight: "1.15" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.2" }],
      },
      spacing: {
        "section": "6rem",
        "section-sm": "3rem",
      },
      maxWidth: {
        "prose-lg": "72ch",
        "prose-xl": "80ch",
      },
      transitionTimingFunction: {
        "editorial": "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
      animation: {
        "fade-up": "fadeUp 0.7s cubic-bezier(0.25, 0.1, 0.25, 1) forwards",
        "fade-in": "fadeIn 0.6s ease forwards",
        "scroll-prompt": "scrollPrompt 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scrollPrompt: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.3" },
          "50%":      { transform: "translateY(8px)", opacity: "0.8" },
        },
      },
      typography: {
        editorial: {
          css: {
            "--tw-prose-body":        "#54432C",
            "--tw-prose-headings":    "#3A2E1E",
            "--tw-prose-links":       "#D4AF37",
            "--tw-prose-bold":        "#3A2E1E",
            "--tw-prose-quotes":      "#8B7355",
            "--tw-prose-quote-borders": "#D4AF37",
            fontFamily:               "Inter, system-ui, sans-serif",
            fontSize:                 "1.0625rem",
            lineHeight:               "1.8",
          },
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};

export default config;
