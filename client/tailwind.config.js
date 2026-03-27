/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#0B0F19',
        cardBg: 'rgba(30, 41, 59, 0.7)',
        primary: '#8B5CF6', 
        secondary: '#10B981', 
        accent: '#3B82F6', 
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}