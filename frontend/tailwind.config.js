export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#fbf6ed',
          100: '#f4e8d2',
          200: '#e3c894',
          300: '#c99555',
          400: '#a76d35',
          500: '#7d4a28',
          600: '#5f3724',
          700: '#3f2a1d',
          800: '#261912'
        },
        leaf: '#3e5f4b',
        indigoInk: '#1f2f45',
        vermilion: '#9f3b2f',
        gold: '#c79a3d'
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 20px 60px rgba(38, 25, 18, 0.12)'
      }
    }
  },
  plugins: []
};
