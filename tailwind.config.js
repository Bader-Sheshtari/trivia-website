/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Kuwait National Assembly palette: green · gold · woody-brown · seat-teal
        'kw-green': {
          DEFAULT: '#0e6b3f',
          dark: '#0a4429',
          deep: '#052e1c',
          light: '#188a52',
        },
        'kw-gold': {
          DEFAULT: '#c9a227',
          light: '#e8c969',
        },
        'kw-wood': {
          DEFAULT: '#6b4423',
          deep: '#3a2414',
          light: '#9a6a3a',
          pale: '#c9a06b',
        },
        'kw-teal': {
          DEFAULT: '#3a6e78',
          deep: '#244a52',
          light: '#5a929c',
        },
        // functional accent only (wrong answers / timer danger)
        'kw-red': {
          DEFAULT: '#c41e3a',
          light: '#e23b54',
        },
        'kw-cream': '#f7f1e3',
      },
      fontFamily: {
        arabic: ['Tajawal', 'Cairo', 'system-ui', 'sans-serif'],
        display: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px rgba(201,162,39,0.55)',
        'glow-green': '0 0 25px rgba(14,122,72,0.6)',
        'glow-red': '0 0 25px rgba(196,30,58,0.6)',
        'inner-panel': 'inset 0 2px 8px rgba(0,0,0,0.45)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shake: {
          '0%,100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-10px)' },
          '40%': { transform: 'translateX(10px)' },
          '60%': { transform: 'translateX(-7px)' },
          '80%': { transform: 'translateX(7px)' },
        },
        'pulse-strong': {
          '0%,100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.12)', opacity: '0.85' },
        },
        'correct-glow': {
          '0%,100%': { boxShadow: '0 0 0px rgba(14,122,72,0.4)' },
          '50%': { boxShadow: '0 0 35px rgba(14,122,72,0.95)' },
        },
        'star-pop': {
          '0%': { transform: 'scale(0) rotate(-30deg)' },
          '70%': { transform: 'scale(1.3) rotate(8deg)' },
          '100%': { transform: 'scale(1) rotate(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'spotlight-sweep': {
          '0%,100%': { opacity: '0.25' },
          '50%': { opacity: '0.6' },
        },
        confetti: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        'trophy-bounce': {
          '0%': { transform: 'scale(0) rotate(-20deg)', opacity: '0' },
          '60%': { transform: 'scale(1.25) rotate(10deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(0)', opacity: '1' },
        },
        'bubble-in': {
          '0%': { transform: 'scale(0.6) translateY(10px)', opacity: '0' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'scale-in': 'scale-in 0.35s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        shake: 'shake 0.5s ease-in-out',
        'pulse-strong': 'pulse-strong 0.6s ease-in-out infinite',
        'correct-glow': 'correct-glow 1s ease-in-out infinite',
        'star-pop': 'star-pop 0.45s ease-out',
        float: 'float 3s ease-in-out infinite',
        'spotlight-sweep': 'spotlight-sweep 4s ease-in-out infinite',
        confetti: 'confetti linear forwards',
        'trophy-bounce': 'trophy-bounce 0.8s ease-out',
        'bubble-in': 'bubble-in 0.4s ease-out',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
}
