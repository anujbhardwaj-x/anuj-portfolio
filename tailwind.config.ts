import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./src/app/**/*.{ts,tsx,js,jsx}", "./src/components/**/*.{ts,tsx,js,jsx}"],
  theme: { extend: {
    colors: {
      'brand-1': '#6b21a8',
      'brand-2': '#7c3aed',
      'accent': '#a78bfa'
    }
  } },
  plugins: [],
}
export default config;
