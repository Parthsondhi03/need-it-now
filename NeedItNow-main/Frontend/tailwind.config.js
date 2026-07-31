/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coral: {
          50: '#fff1f0',
          100: '#ffe1de',
          200: '#ffc7c2',
          300: '#ffa399',
          400: '#ff6f61',
          500: '#f85a4f',
          600: '#e53e3e',
          700: '#c62828',
        },
      },
    },
  },
  plugins: [],
}
