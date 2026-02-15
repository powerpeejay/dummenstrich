/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#8B4513',
        'primary-light': '#A0522D',
        accent: '#FFD700',
        'accent-dark': '#DAA520',
        surface: '#2d2d2d',
        danger: '#DC143C',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
