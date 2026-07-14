/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        coffee: {
          dark: '#3E2723',      // Dark Coffee
          brown: '#6F4E37',     // Brown
          cream: '#F5F5DC',     // Cream
          gold: '#D4AF37',      // Gold Accent
          card: '#FAF6F0',      // Soft cream-white for cards
          darkbg: '#18100F',    // Dark mode deep coffee background
          darkcard: '#241917'   // Dark mode card background
        }
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      animation: {
        'steam-slow': 'steam 6s ease-in-out infinite',
        'steam-medium': 'steam 4.5s ease-in-out infinite',
        'steam-fast': 'steam 3s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(0) scaleX(0.8) translateX(0)', opacity: '0' },
          '15%': { opacity: '0.5' },
          '50%': { transform: 'translateY(-30px) scaleX(1.2) translateX(4px)', opacity: '0.8' },
          '80%': { opacity: '0.3' },
          '100%': { transform: 'translateY(-60px) scaleX(1.5) translateX(-4px)', opacity: '0' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' }
        }
      }
    },
  },
  plugins: [],
}
