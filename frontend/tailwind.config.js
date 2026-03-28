/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#1E3A8A',  // Primary Blue
        secondary: '#FBBF24', // Secondary Amber
        accent: '#D946EF',    // Accent Pink
      },
      backdropBlur: {
        'md': '12px', // Glass blur effect
      },
      boxShadow: {
        'premium': '0 4px 30px rgba(255, 0, 255, 0.7)', // Glow shadow
      },
    },
  },
  plugins: [],
};