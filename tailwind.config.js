/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Body text
        serif: ['Playfair Display', 'serif'], // Headings
      },
      colors: {
        // The Earthy/Premium Palette
        primary: {
          DEFAULT: '#2c5282', // Deep Blue (Headings)
          dark: '#1e3a5f',    // Footer/Darker accents
          light: '#6b9bd1',   // Icons/Highlights
        },
        surface: {
          50: '#f8fafc',      // White-ish background
          100: '#f0f4f8',     // Light Grey/Blue background (About Section)
          200: '#e8f0f7',     // Slightly darker (Products Section)
        },
        text: {
          main: '#2d3748',    // Body text (Charcoal)
          muted: '#718096',   // Less important text
        },
        accent: '#9caf88',    // Sage Green (Nature/Eco feel)
      }
    },
  },
  plugins: [],
}