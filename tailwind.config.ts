import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      fontFamily: {
        header: "var(--font-italiana)",
        body: "var(--font-roboto)",
      },
      inset: {
        18: "72px",
        34: "136px",
      },
      height: {
        18: "18rem",
        hero: "calc(100vh - 98px)",
      },
      boxShadow: {
        brands: "0px -2px 4px 0px #000",
      },
    },
  },
  plugins: [],
};
export default config;
