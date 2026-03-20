import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        vercel: '#0a0a0a',
        brand: '#8b5cf6'
      }
    },
  },
  plugins: [],
};
export default config;
