/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-amber': '#d97706',
      },
      fontFamily: {
        'noto-sans-sc': ['Noto Sans SC', 'sans-serif'],
      },
      animation: {
        'dna-left': 'dna-left 3.5s ease-in-out infinite',
        'dna-right': 'dna-right 3.5s ease-in-out infinite',
        'glitch-1': 'glitch-1 0.25s infinite',
        'glitch-2': 'glitch-2 0.2s infinite linear',
      },
      keyframes: {
        'dna-left': {
          '0%, 100%': { transform: 'translateX(-35px) scale(0.8)', opacity: '0.1' },
          '50%': { transform: 'translateX(35px) scale(1.2)', opacity: '0.9', color: '#fbbf24' },
        },
        'dna-right': {
          '0%, 100%': { transform: 'translateX(35px) scale(0.8)', opacity: '0.1' },
          '50%': { transform: 'translateX(-35px) scale(1.2)', opacity: '0.9', color: '#fcd34d' },
        },
        'glitch-1': {
          '0%': { transform: 'translate(3px, 3px)', filter: 'hue-rotate(90deg)' },
          '25%': { transform: 'translate(-3px, -3px)', filter: 'hue-rotate(0deg)' },
          '50%': { transform: 'translate(3px, -3px)', filter: 'hue-rotate(180deg)' },
          '75%': { transform: 'translate(-3px, 3px)', filter: 'hue-rotate(270deg)' },
          '100%': { transform: 'translate(0)' },
        },
        'glitch-2': {
          '0%': { transform: 'translate(-3px, -3px)' },
          '25%': { transform: 'translate(3px, 3px)' },
          '50%': { transform: 'translate(-3px, 3px)' },
          '75%': { transform: 'translate(3px, -3px)' },
          '100%': { transform: 'translate(0)' },
        },
      },
    },
  },
  plugins: [],
}
