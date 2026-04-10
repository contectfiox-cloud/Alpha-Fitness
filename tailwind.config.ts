import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        bg: {
          primary: "#0A0A0A",
          secondary: "#111111",
        },
        surface: "#1A1A1A",
        text: {
          primary: "#FFFFFF",
          secondary: "#A0A0A0",
        },
        accent: {
          DEFAULT: "#CC0000",
          hover: "#FF0000",
        },
        divider: "#2A2A2A",
      },
      fontFamily: {
        bebas: ["var(--font-bebas)"],
        barlow: ["var(--font-barlow)"],
        inter: ["var(--font-inter)"],
      },
    },
  },
  plugins: [],
};
export default config;
