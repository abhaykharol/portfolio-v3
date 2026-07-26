/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          black: "#050505",
          cyan: "#00f5ff",
          purple: "#8b5cf6",
        },
      },
    },
  },
  plugins: [],
}