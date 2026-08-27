import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "var(--brand-50, #fef2f2)",
          100: "var(--brand-100, #ffe1e1)",
          500: "var(--brand-500, #ef4444)",
          600: "var(--brand-600, #dc2626)",
          700: "var(--brand-700, #b91c1c)",
          900: "var(--brand-900, #7f1d1d)",
        },
      },
    },
  },
  plugins: [],
};
export default config;
