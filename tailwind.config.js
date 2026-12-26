/** @type {import('tailwindcss').Config} */

const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      xs: "480px",
      ...defaultTheme.screens,
    },
    extend: {
      fontFamily: {
        fira: ["var(--font-fira)", ...defaultTheme.fontFamily.mono],
        heebo: ["var(--font-heebo)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary_yellow: "#F4AB3B",
        primary_black: "#000000",
        primary_black_light: "#1f272e",
        primary_blue: "#5c7196",
        primary_grey: "#acb7c0",
      },
    },
  },
  plugins: [],
};
