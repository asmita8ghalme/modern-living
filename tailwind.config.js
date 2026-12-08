/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#EEE6D9',
        beige: '#DACDB7',
        gold: { DEFAULT: '#C6A574', dark: '#A98650' },
        charcoal: '#252525',
        warmgrey: '#8C8378',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(37, 37, 37, 0.12)',
        lift: '0 24px 60px -20px rgba(37, 37, 37, 0.18)',
      },
    },
  },
  plugins: [],
}