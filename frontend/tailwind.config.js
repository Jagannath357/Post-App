/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens: {
      xxsm: "320px",
      xlsm: "400px",
      xsm: "470px",
      sm: "600px",
      md: "768px",
      lg: "900px",
      xl: "1024px",
      xxl: "1250px"
    },
    extend: {},
  },
  plugins: [],
};
