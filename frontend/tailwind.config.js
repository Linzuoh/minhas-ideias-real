/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        fantasy: {
          dark: '#1a1a1a',
          darker: '#0f0f0f',
          accent: '#8b5a2b',
          gold: '#ffd700',
        },
      },
    },
  },
  plugins: [],
}