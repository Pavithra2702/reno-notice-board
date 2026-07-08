/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1C2333",
        slate: {
          950: "#0F1424",
        },
        brand: {
          50: "#EEF1FF",
          100: "#DDE3FF",
          500: "#4C5FD8",
          600: "#3C4EC2",
          700: "#30409E",
        },
        urgent: {
          500: "#D8453C",
          50: "#FDECEB",
        },
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
