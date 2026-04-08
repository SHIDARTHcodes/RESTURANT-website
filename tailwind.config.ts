import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fdf6ee",
          100: "#f6dfc7",
          200: "#eac08f",
          300: "#d59a57",
          400: "#c07830",
          500: "#a0551e",
          600: "#833f18",
          700: "#5d2a11",
          800: "#3b1a0a",
          900: "#1d0c05",
        },
      },
      boxShadow: {
        "soft-glow": "0 8px 40px rgba(0,0,0,0.25)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top, rgba(255,255,255,0.12), transparent 55%)",
      },
    },
  },
  plugins: [],
};

export default config;

