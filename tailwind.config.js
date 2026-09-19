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
        sans: ['Inter', 'Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        bgObsidian: '#050507',
        surfacePanel: '#0A0A0F',
        surfaceCard: '#101017',
        surfaceCardHover: '#161622',
        borderSubtle: 'rgba(255, 255, 255, 0.08)',
        borderHighlight: 'rgba(139, 92, 246, 0.3)',
        accentPrimary: '#8B5CF6',
        accentSecondary: '#06B6D4',
        accentSuccess: '#10B981',
        textMain: '#F5F5F5',
        textMuted: '#8B8B95',
      },
      animation: {
        'grid-pulse': 'gridPulse 8s ease-in-out infinite',
        'subtle-pulse': 'subtlePulse 3s ease-in-out infinite',
        'packet-flow': 'packetFlow 2s linear infinite',
      },
      keyframes: {
        gridPulse: {
          '0%, 100%': { opacity: '0.15' },
          '50%': { opacity: '0.35' },
        },
        subtlePulse: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        packetFlow: {
          '0%': { transform: 'translateX(0%)', opacity: '0.2' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0.2' },
        }
      },
    },
  },
  plugins: [],
}