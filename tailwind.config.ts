import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#102A56",
          ink: "#1F2937",
          gold: "#A87842",
          line: "#D8E0EE",
          paper: "#F7F8FA"
        }
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "Inter",
          "Noto Sans SC",
          "Source Han Sans SC",
          "Microsoft YaHei",
          "sans-serif"
        ],
        song: [
          "var(--font-song)",
          "Noto Serif SC",
          "Source Han Serif SC",
          "serif"
        ]
      }
    }
  },
  plugins: []
};

export default config;
