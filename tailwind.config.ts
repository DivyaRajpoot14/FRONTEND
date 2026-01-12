import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#102A43",
        accent: "#9F86C0",
        surface: "#F5F3F9",
        textDark: "#1E293B",
        textMuted: "#64748B",
      },
    },
  },
  plugins: [],
};

export default config;
