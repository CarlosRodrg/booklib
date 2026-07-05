/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d7fe',
          300: '#a5bcfd',
          400: '#8198fb',
          500: '#6374f6',
          600: '#4f55eb',
          700: '#3e3fd0',
          800: '#2c2d9e',
          900: '#1e1e6e',
          950: '#13134a',
        },
        slate: {
          850: '#1a2035',
          900: '#0f172a',
          950: '#080e1d',
        }
      },
    },
  },
  plugins: [],
};
