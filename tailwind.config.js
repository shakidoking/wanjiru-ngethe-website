/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0B1F3A',
        forest: '#0F4C3A',
        gold: '#C89B3C',
        ivory: '#FAF9F6',
        sand: '#EDE6D6',
        ink: '#1C1C1C',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Public Sans"', 'sans-serif'],
      },
      keyframes: {
        drawLine: {
          '0%': { strokeDashoffset: '240' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        draw: 'drawLine 1.1s ease-out 0.4s forwards',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(11, 31, 58, 0.08)',
      },
    },
  },
  plugins: [],
}