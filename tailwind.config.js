/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080808',
        charcoal: '#151310',
        gold: '#D4A64A',
        saffron: '#F39432',
        ivory: '#F5E8D0',
        burnt: '#8D3024',
        muted: '#A39B8E',
      },
      fontFamily: {
        display: ['"Fraunces"', '"Playfair Display"', 'serif'],
        italicSerif: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Manrope"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
