/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}', // Next.js App Router
  ],
  theme: {
    extend: {
      colors: {
        // Main Card/UI Background
        'manifestie-white': '#F8F7FA',

        // Text Colors
        'manifestie-text-dark': '#2C2B30',
        'manifestie-text-light': '#5E5D66',

        // Icon/Accent Colors
        'manifestie-purple-accent': '#9A7DDF',

        // Background Gradient (Approximated)
        'manifestie-bg-light-blue': '#B3D0F0',
        'manifestie-bg-light-purple': '#D1B3F0',
        'manifestie-bg-soft-pink': '#F0D1E0',
        'manifestie-bg-soft-lavender': '#E0D1F0',

        // Button/Input Border (subtle)
        'manifestie-border-light': '#E0E0E0',
      },
      boxShadow: {
        'manifestie-card-shadow': '0 10px 30px rgba(0, 0, 0, 0.08)',
      },
      backgroundImage: {
        'manifestie-gradient-bg': 'linear-gradient(135deg, #B3D0F0 0%, #D1B3F0 30%, #F0D1E0 70%, #E0D1F0 100%)',
        // Purple-focused gradient using existing theme tokens
        'manifestie-purple-gradient': 'linear-gradient(135deg, #D1B3F0 0%, #9A7DDF 100%)',
      },
    },
  },
  plugins: [],
};