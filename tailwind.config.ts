import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      spacing: {
        "section": "24px",
        "section-lg": "32px",
      },
      minWidth: {
        "tap": "44px",
      },
      minHeight: {
        "tap": "44px",
      },
    },
  },
  plugins: [],
};

export default config;
