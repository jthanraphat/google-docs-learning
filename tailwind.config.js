/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gdocs: {
          blue: '#1A73E8',
          'blue-dark': '#1557B0',
          'blue-light': '#E8F0FE',
          canvas: '#F8F9FA',
          border: '#DADCE0',
          ink: '#202124',
          muted: '#5F6368',
        },
      },
      fontFamily: {
        sans: ['"Google Sans"', '"Noto Sans Thai"', 'sans-serif'],
        heading: ['"Google Sans"', '"Noto Sans Thai"', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 1px 3px 1px rgba(60, 64, 67, 0.15), 0 1px 2px 0 rgba(60, 64, 67, 0.30)',
        card: '0 1px 2px rgba(60, 64, 67, 0.08), 0 2px 6px rgba(60, 64, 67, 0.06)',
      },
    },
  },
  plugins: [],
};
