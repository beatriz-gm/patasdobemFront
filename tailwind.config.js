/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F4F1DE",
        terracotta: "#E07A5F",
        navy: "#3D405B",
        sage: "#81B29A",
      },
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
        heading: ["Quicksand", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};