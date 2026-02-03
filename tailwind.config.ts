import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "deep-navy": "#1e3a8a",
        "royal-blue": "#00008b",
        "sky-blue": "#60a5fa",
        "light-wash": "#f0f7ff",
        "shadow-blue": "#bfdbfe",
        "dark-bg": "#0f172a",
        "light-text": "#93c5fd",
        "pie-todo": "#bfdbfe",
        "pie-working": "#60a5fa",
        "pie-done": "#1e40af",
      },
      fontFamily: {
        geist: ["Geist", "sans-serif"],
      },
      boxShadow: {
        neubrutalist: "6px 6px 0px #bfdbfe",
        "neubrutalist-lg": "8px 8px 0px #bfdbfe",
        "neubrutalist-hover": "4px 4px 0px #bfdbfe",
        "neubrutalist-dark": "6px 6px 0px #1e3a8a",
      },
    },
  },
  plugins: [],
};

export default config;
