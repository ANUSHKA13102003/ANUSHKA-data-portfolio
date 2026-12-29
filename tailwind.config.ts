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
        ivory: "#F8F7F2",
        paper: "#FDFCF8",
        ink: "#171B2B",
        "ink-muted": "#4B5063",
        "ink-soft": "#666B7D",
        cobalt: "#3657E8",
        "cobalt-dark": "#2542C4",
        coral: "#F07862",
        "coral-deep": "#B8472F",
        teal: "#5D938B",
        "teal-deep": "#3D6E67",
        amber: "#E4AA53",
        "amber-deep": "#A8701D",
        line: "#E5E4DF",
        "line-strong": "#D2D0C8",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      backgroundImage: {
        "editorial-grid":
          "linear-gradient(to right, rgba(23, 27, 43, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 27, 43, 0.045) 1px, transparent 1px)",
        "editorial-dots":
          "radial-gradient(rgba(23, 27, 43, 0.12) 1px, transparent 1px)",
      },
      boxShadow: {
        editorial: "0 18px 42px -24px rgba(23, 27, 43, 0.22)",
        card: "0 10px 28px -18px rgba(23, 27, 43, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
