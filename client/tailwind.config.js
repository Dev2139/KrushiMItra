/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#166534',
          dark: '#14532D',
          light: '#15803D',
        },
        secondary: '#22C55E',
        'light-green': '#DCFCE7',
        golden: '#EAB308',
        cream: '#FFFBEB',
        earth: '#92400E',
        ink: '#1F2937',
      },
      fontFamily: {
        sans: ['"Noto Sans Gujarati"', '"Nirmala UI"', '"Shruti"', 'system-ui', '-apple-system', 'sans-serif'],
        gu: ['"Noto Sans Gujarati"', '"Nirmala UI"', '"Shruti"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(20, 83, 45, 0.10)',
        'card-hover': '0 10px 28px -6px rgba(20, 83, 45, 0.18)',
      },
    },
  },
  plugins: [],
};
