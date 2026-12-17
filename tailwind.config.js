/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F7F5',
        paper2: '#EFEFED',
        card: '#FFFFFF',
        line: '#E2E2DF',
        ink: '#121212',
        slate2: '#4A4A48',
        accent: '#D31A26',
        'accent-dark': '#B0141E',
        amberbg: '#FEF3C7',
        amberline: '#92400E',
        'club-green': '#16A34A',
        'club-green-dark': '#15803D',
        'club-fuchsia': '#D946EF',
        'club-fuchsia-dark': '#A21CAF',
      },
      fontFamily: {
        display: ['Barlow Condensed', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        md: '6px',
      },
    },
  },
  plugins: [],
};
