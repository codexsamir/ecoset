/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './context/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        serif: ['var(--font-playfair)', 'serif']
      },
      colors: {
        brand: {
          primary: '#2C3E50',
          accent: '#C9A96E',
          text: '#1A1A1A',
          background: '#F5F7FA'
        },
        foreground: '#1A1A1A',
        background: '#FAFAF8',
        muted: '#6D7278'
      },
      keyframes: {
        'blur-in': {
          '0%': { filter: 'blur(12px)', opacity: '0', transform: 'translateY(8px)' },
          '100%': { filter: 'blur(0)', opacity: '1', transform: 'translateY(0)' }
        },
        'scroll-down': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' }
        },
        'scroll-up': {
          '0%': { transform: 'translateY(-50%)' },
          '100%': { transform: 'translateY(0)' }
        },
        'nav-enter': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        }
      },
      animation: {
        'blur-in': 'blur-in 0.8s ease-out forwards',
        'scroll-down': 'scroll-down 30s linear infinite',
        'scroll-up': 'scroll-up 30s linear infinite',
        'nav-enter': 'nav-enter 0.7s ease-out forwards'
      },
      boxShadow: {
        layered:
          'rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px'
      }
    }
  },
  plugins: []
};
