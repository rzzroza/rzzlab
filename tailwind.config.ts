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
        base: {
          950: "#08080a",
          900: "#0c0c0e",
          800: "#141417",
          700: "#1c1c21",
          600: "#2a2a32",
        },
        ink: {
          100: "#f4f4f2",
          200: "#e0e0dc",
          300: "#a8a8a2",
          400: "#6e6e68",
        },
        signal: {
          long: "#b8f000",
          short: "#ff4d4d",
          neutral: "#f0a500",
        },
        accent: {
          DEFAULT: "#00e5ff",
          muted: "#00a3b8",
        },
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;