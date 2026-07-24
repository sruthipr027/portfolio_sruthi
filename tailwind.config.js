/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
      colors: {
        background: '#000000',
        foreground: '#FFFFFF',
        card: '#1A1A1A',
      },
      animation: {
        'scroll-indicator': 'scrollIndicator 2s ease-in-out infinite',
      },
      keyframes: {
        scrollIndicator: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(8px)' },
        },
      },
      willChange: {
        transform: 'transform',
        opacity: 'opacity',
        'transform-opacity': 'transform, opacity',
      },
    },
  },
  plugins: [],
}