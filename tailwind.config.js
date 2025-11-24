/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-bg': '#0B0B12',
        'neon-accent': '#14F195',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}