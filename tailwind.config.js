/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#030a0f",
          900: "#060e14",
          800: "#0a1a24",
          700: "#0c2e40",
          600: "#155e75",
        },
        aqua: {
          400: "#67e8f9",
          300: "#a5f3fc",
          200: "#cffafe",
          500: "#22d3ee",
          600: "#0e7490",
        },
      },
      fontFamily: {
        mono: ["'Fira Code'", "monospace"],
        sans: ["'DM Sans'", "sans-serif"],
        display: ["'Syne'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
