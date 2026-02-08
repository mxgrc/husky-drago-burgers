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
        'drago-dark': '#1a1a1a',
        'drago-gold': '#d4af37',
        'drago-orange': '#ff6b35',
        'drago-red': '#dc2626',
      },
      fontFamily: {
        'display': ['Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
