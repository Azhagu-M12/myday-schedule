/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF8F4',
          100: '#F6F1E9',
          200: '#EFE7DA',
          300: '#E4D7C4',
        },
        nude: {
          100: '#F3E7DC',
          200: '#E9D5C3',
          300: '#DCC1A6',
          400: '#CBAA88',
          500: '#B9936C',
        },
        mocha: {
          200: '#C4AB94',
          300: '#A98B71',
          400: '#8A6D53',
          500: '#6E5340',
          600: '#573F2F',
          700: '#443024',
          800: '#35251B',
          900: '#281B14',
        },
        terra: {
          100: '#F7E5DE',
          500: '#C0654A',
          600: '#A54E36',
        },
        gold: {
          100: '#F5EAD3',
          500: '#B98A2E',
          600: '#96701F',
        },
        sage: {
          100: '#E6EBE0',
          500: '#6F8563',
          600: '#5A6E50',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(87, 63, 47, 0.06), 0 8px 24px -12px rgba(87, 63, 47, 0.18)',
        lifted: '0 2px 4px rgba(87, 63, 47, 0.08), 0 16px 40px -16px rgba(87, 63, 47, 0.28)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(192, 101, 74, 0.35)' },
          '100%': { boxShadow: '0 0 0 12px rgba(192, 101, 74, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
      },
    },
  },
  plugins: [],
};
