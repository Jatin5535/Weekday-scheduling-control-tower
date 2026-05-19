/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy:   { DEFAULT: '#070b18', 50: '#0d1325', 100: '#151d38', 200: '#1e2a4a' },
        accent: { DEFAULT: '#6366f1', light: '#a5b4fc', dark: '#4f46e5', glow: 'rgba(99,102,241,0.25)' },
        cyan:   { DEFAULT: '#06b6d4', light: '#22d3ee', glow: 'rgba(6,182,212,0.2)' },
        surface:{ DEFAULT: 'rgba(255,255,255,0.03)', hover: 'rgba(255,255,255,0.07)', active: 'rgba(99,102,241,0.12)' },
      },
      boxShadow: {
        glow: '0 0 20px rgba(99,102,241,0.35), 0 0 60px rgba(99,102,241,0.1)',
        'glow-lg': '0 0 40px rgba(99,102,241,0.4), 0 0 80px rgba(99,102,241,0.15)',
        'glow-cyan': '0 0 20px rgba(6,182,212,0.3)',
        card: '0 4px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
        'card-hover': '0 12px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
        'inner-glow': 'inset 0 0 60px rgba(99,102,241,0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-in': 'slideIn 0.35s cubic-bezier(0.16,1,0.3,1)',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16,1,0.3,1)',
        'pulse-soft': 'pulseSoft 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s ease infinite',
        'border-pulse': 'borderPulse 3s ease-in-out infinite',
        'count-up': 'countUp 0.6s cubic-bezier(0.16,1,0.3,1)',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn: { from: { transform: 'translateX(100%)', opacity: '0' }, to: { transform: 'translateX(0)', opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseSoft: { '0%,100%': { opacity: '1', transform: 'scale(1)' }, '50%': { opacity: '0.6', transform: 'scale(0.95)' } },
        shimmer: { from: { backgroundPosition: '-200% 0' }, to: { backgroundPosition: '200% 0' } },
        float: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-20px)' } },
        gradientShift: { '0%,100%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' } },
        borderPulse: { '0%,100%': { borderColor: 'rgba(99,102,241,0.2)' }, '50%': { borderColor: 'rgba(99,102,241,0.5)' } },
        countUp: { from: { opacity: '0', transform: 'translateY(10px) scale(0.95)' }, to: { opacity: '1', transform: 'translateY(0) scale(1)' } },
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(at 40% 20%, rgba(99,102,241,0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(6,182,212,0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(99,102,241,0.04) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
};
