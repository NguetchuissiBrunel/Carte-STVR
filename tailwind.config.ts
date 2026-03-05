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
        background: "var(--background)",
        foreground: "var(--foreground)",
        medical: {
          primary: "#0d9488", // teal-600
          secondary: "#0284c7", // sky-600
          accent: "#f43f5e", // rose-500
          light: "#f0fdfa", // teal-50
          dark: "#134e4a", // teal-900
        },
      },
    },
  },
  plugins: [],
};
export default config;
