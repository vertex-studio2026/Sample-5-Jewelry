/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: { DEFAULT: '#B08D57', light: '#C9A97C', deep: '#8F6F42' },
        ivory: '#FAF6EF',
        cream: '#F3ECE0',
        champagne: '#EADFC8',
        charcoal: '#1E1B17',
        ink: '#2A2621',
        stone: '#71695D',
        mist: '#A79E91',
        line: '#E7DECC',
        whatsapp: '#25D366',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 24px 64px -24px rgba(30, 27, 23, 0.20)',
        card: '0 40px 90px -35px rgba(30, 27, 23, 0.28)',
        ring: '0 0 0 6px rgba(176, 141, 87, 0.15)',
      },
    },
  },
  plugins: [],
}
