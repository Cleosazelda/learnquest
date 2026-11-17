/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        quest: {
          purple: '#6C3FE0',
          'purple-dark': '#4A2BAD',
          'purple-light': '#9B72FF',
          gold: '#FFD700',
          'gold-dark': '#E6B800',
          navy: '#0F0F2E',
          'navy-light': '#1A1A4E',
          cyan: '#00E5FF',
          pink: '#FF4FA3',
          green: '#4CAF50',
          red: '#FF4757',
          orange: '#FF6B35',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
        'float': 'float 3s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        twinkle: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.5, transform: 'scale(0.8)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: 0, transform: 'translateY(-30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'quest-gradient': 'linear-gradient(135deg, #0F0F2E 0%, #1A1A4E 50%, #0F0F2E 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(108,63,224,0.3) 0%, rgba(155,114,255,0.1) 100%)',
        'gold-gradient': 'linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)',
        'success-gradient': 'linear-gradient(135deg, #4CAF50 0%, #45B349 100%)',
        'danger-gradient': 'linear-gradient(135deg, #FF4757 0%, #FF6B35 100%)',
      },
      boxShadow: {
        'pixel': '4px 4px 0px rgba(0,0,0,0.5)',
        'pixel-gold': '4px 4px 0px rgba(230,184,0,0.8)',
        'pixel-purple': '4px 4px 0px rgba(74,43,173,0.8)',
        'glow': '0 0 20px rgba(108,63,224,0.6)',
        'glow-gold': '0 0 20px rgba(255,215,0,0.6)',
        'glow-cyan': '0 0 20px rgba(0,229,255,0.6)',
      },
    },
  },
  plugins: [],
}
