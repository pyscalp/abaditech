/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0A192F', // Dark Navy
        'secondary': '#172A45', // Lighter Navy
        'accent': '#64FFDA', // Bright Aqua/Mint
        'light': '#CCD6F6', // Light Slate
        'dark': '#8892B0', // Slate
      },
      fontFamily: {
        'sans': ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}