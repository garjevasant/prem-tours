/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#103B2F",
        emeraldBrand: "#20C997",
        cream: "#F7F5EF",
        gold: "#D5AD62",
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 50px -12px rgba(16, 59, 47, 0.14)",
        card: "0 12px 32px -8px rgba(16, 59, 47, 0.09)",
      },
    },
  },
  plugins: [],
};
