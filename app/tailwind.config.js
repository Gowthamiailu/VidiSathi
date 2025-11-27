/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: '#e91e63',
          rose: '#ff699f',
          blush: '#ffa4c2',
          plum: '#7a1e52',
          night: '#0f0e17',
        },
      },
      fontFamily: {
        display: ['"Segoe UI"', 'Roboto', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} 