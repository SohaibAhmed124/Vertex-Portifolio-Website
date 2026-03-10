/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:   '#0C1B33',
        'off-white': '#F8FBFF',
        'brand-slate': '#334155',
        'brand-muted': '#64748B',
        'brand-light': '#94A3B8',
        'brand-border': '#E2EEF9',
        brand: {
          50:  '#EFF8FF',
          100: '#DBEFFE',
          200: '#BAE0FD',
          300: '#7CC8FB',
          400: '#38AAF8',
          500: '#0E8DE6',
          600: '#0270C4',
          700: '#0359A0',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body:    ['Outfit', 'sans-serif'],
        sans:    ['Outfit', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem,6vw,5.5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.2rem,4vw,3.5rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2rem,3vw,3rem)',     { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      boxShadow: {
        'brand-sm': '0 1px 3px rgba(14,141,230,.06), 0 1px 2px rgba(0,0,0,.04)',
        'brand-md': '0 4px 20px rgba(14,141,230,.10), 0 2px 8px rgba(0,0,0,.04)',
        'brand-lg': '0 20px 60px rgba(14,141,230,.12), 0 8px 24px rgba(0,0,0,.06)',
        'brand-xl': '0 30px 80px rgba(14,141,230,.18), 0 12px 32px rgba(0,0,0,.08)',
      },
      borderRadius: {
        'xl2': '40px',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-down': {
          '0%':   { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        'shimmer': {
          '0%':   { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
      },
      animation: {
        'fade-up':    'fade-up 0.6s ease-out forwards',
        'fade-in':    'fade-in 0.4s ease-out forwards',
        'slide-down': 'slide-down 0.28s ease-out forwards',
        'pulse-dot':  'pulse-dot 2s ease-in-out infinite',
        'shimmer':    'shimmer 2.5s ease-in-out infinite',
      },
      backgroundImage: {
        'gradient-hero':   'linear-gradient(160deg, #FFFFFF 0%, #EFF8FF 50%, #DBEFFE 100%)',
        'gradient-brand':  'linear-gradient(135deg, #0270C4 0%, #0359A0 100%)',
        'gradient-light':  'linear-gradient(135deg, #DBEFFE 0%, #BAE0FD 100%)',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
};
