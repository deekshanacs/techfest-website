/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'techfest-primary': '#00f2fe',
        'techfest-secondary': '#0575e6',
        'techfest-dark': '#0b0d17',
        'techfest-glass': 'rgba(255, 255, 255, 0.1)',
        'techfest-neon': '#00ff88',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'robotic-move': 'robotic-move 0.5s ease-in-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #00f2fe' },
          '100%': { boxShadow: '0 0 20px #00f2fe, 0 0 30px #0575e6' },
        },
        'robotic-move': {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-5px) rotate(2deg)' },
          '100%': { transform: 'translateY(0) rotate(0deg)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}