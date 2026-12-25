/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        serif: ['"Newsreader"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        sand: {
          50: '#FBF9F5',
          100: '#F6F2EA',
          200: '#EAE2D3',
          300: '#D8CBB5',
          800: '#2A2622',
          900: '#161412',
          950: '#0E0D0C',
        },
        terracotta: {
          DEFAULT: '#C84B31',
          light: '#E26D52',
          dark: '#9E3520',
        },
        brass: {
          DEFAULT: '#B8863B',
          light: '#E0A952',
          dark: '#8C6223',
        },
        sage: {
          DEFAULT: '#4F6D5A',
          light: '#749680',
        },
      },
    },
  },
  plugins: [],
};
