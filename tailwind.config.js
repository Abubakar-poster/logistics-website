/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // blue-600
        secondary: "#16a34a", // green-600
        dark: "#1f2937", // gray-800
      },
    },
  },
  plugins: [],
};
