/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 14px 30px rgba(59, 35, 109, 0.06)',
      },
      colors: {
        brand: {
          50: '#f6f2ff',
          100: '#ece5ff',
          200: '#d8c9ff',
          300: '#b79bff',
          400: '#8a62ff',
          500: '#7a4cf5',
          600: '#5d33d1',
          700: '#4b2aa6',
          800: '#39217b',
          900: '#271b55',
        },
      },
      fontFamily: {
        sans: [
          'Segoe UI',
          'Avenir Next',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
