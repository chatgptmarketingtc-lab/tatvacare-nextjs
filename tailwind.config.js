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
        // Legacy tokens (used by existing pages)
        brand: { 50: '#f6f0fb', 100: '#ede6f6', 200: '#a19fcf', 500: '#703b95', 600: '#5c2d82', 700: '#442c84' },
        dark: { 700: '#2d1a54', 800: '#1a1530', 900: '#130f24' },
        g: { 1: '#f5f5f8', 2: '#d0d0da', 3: '#8a8a9a', 4: '#6a6a7a', 6: '#3a3a4a' },
        // Luminous Sovereign design system tokens
        surface: '#f5f6fc',
        'surface-dim': '#d1d4dd',
        'surface-bright': '#f5f6fc',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#eff0f7',
        'surface-container': '#e6e8ef',
        'surface-container-high': '#e0e2ea',
        'surface-container-highest': '#dadde5',
        'on-surface': '#2c2f33',
        'on-surface-variant': '#595b61',
        'surface-variant': '#dadde5',
        'outline': '#74777c',
        'outline-variant': '#abadb3',
        primary: '#79439e',
        'primary-container': '#d499fb',
        'primary-dim': '#6c3791',
        'primary-fixed': '#d499fb',
        'primary-fixed-dim': '#c58cec',
        'on-primary': '#fceeff',
        'on-primary-container': '#4a116f',
        secondary: '#69508b',
        'secondary-container': '#e0c7ff',
        'on-secondary': '#faefff',
        'on-secondary-container': '#543c75',
        tertiary: '#006667',
        'tertiary-container': '#aeffff',
        'on-tertiary-container': '#006565',
      },
      fontFamily: {
        sans: ['Manrope', 'Mulish', 'sans-serif'],
      },
      maxWidth: {
        container: '1140px',
      },
    },
  },
  plugins: [],
};
