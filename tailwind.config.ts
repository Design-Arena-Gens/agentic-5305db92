import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f7f9",
          100: "#dae8ef",
          200: "#b1cfdc",
          300: "#87b6c9",
          400: "#5e9db6",
          500: "#3584a4",
          600: "#276781",
          700: "#1b4a5d",
          800: "#0e2d39",
          900: "#021018"
        }
      }
    }
  },
  plugins: [],
};

export default config;
