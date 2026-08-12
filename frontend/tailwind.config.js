/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f4efe9',
        espresso: '#2b1b12',
        coffee: {
          50: '#faf6f2',
          100: '#f0e4d6',
          300: '#d9b98d',
          500: '#c08c53',
          600: '#a97236',
          700: '#8a5a29',
          900: '#3d2416',
        },
      },
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
