/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#fdf2f4',
          100: '#fbe5e9',
          200: '#f7cad3',
          300: '#f09fae',
          400: '#e46982',
          500: '#d43d5f',
          600: '#b72346',
          700: '#991b38',
          800: '#800020',
          900: '#580016',
          950: '#3b000e',
        },
        brand: {
          50: '#fdf2f4',
          100: '#fbe5e9',
          500: '#800020',
          600: '#701a2b',
          700: '#580016',
          900: '#3b000e',
        },
      },
    },
  },
  plugins: [],
}

