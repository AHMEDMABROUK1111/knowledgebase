/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-fira-mono)', 'monospace'],
      },
      colors: {
        ink: {
          50:  '#f7f4ef',
          100: '#ece5d8',
          200: '#d9ccb5',
          300: '#c1aa88',
          400: '#a98860',
          500: '#8f6d46',
          600: '#75593a',
          700: '#5a4330',
          800: '#3d2e22',
          900: '#1e1510',
        },
        parchment: '#f5efe6',
        gold: '#c9a84c',
        'gold-light': '#e8c97a',
        'deep-navy': '#0d1117',
        'navy': '#161b22',
        'navy-light': '#21262d',
        'border-dark': '#30363d',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-up': 'slideUp 0.4s ease forwards',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
