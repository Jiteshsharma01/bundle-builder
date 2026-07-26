/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#5432C4',
          purpleDark: '#3E2299',
          purpleLight: '#EDEBFB',
        },
        panel: '#F4F3FC',
        badge: '#5432C4',
        sale: '#D0281E',
      },
      fontFamily: {
        // montserrat: ['Montserrat', 'sans-serif'],
        // inter: ['Inter', 'sans-serif'],
        // outfit: ['Outfit', 'sans-serif'],
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}