/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        herb: {
          50: '#f3f8f1',
          100: '#e3efde',
          200: '#c7dfbf',
          300: '#9ec694',
          400: '#71a665',
          500: '#508a45',
          600: '#3d6e35',
          700: '#32582d',
          800: '#2a4727',
          900: '#243b22',
        },
        cream: {
          50: '#fdfcf7',
          100: '#faf7ec',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}