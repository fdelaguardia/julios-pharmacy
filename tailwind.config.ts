import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Pa'lais-matched palette
        'page-bg': '#F7F5F2',
        'offwhite': '#F7F5F2',
        'headline': '#1A2A3E',
        'bodytxt': '#3D3D3A',
        'muted': '#7A7570',
        'blob-orange': '#E8833A',
        'split-green': '#2D6A4A',
        'split-amber': '#D4A820',
        'card-blue': '#5A8FC4',
        'dark-navy': '#1A2A3E',
        'accent': '#1B3A5C',
        'sand': '#FAF5EC',
        'warm-border': '#E8E2D9',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        outfit: ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        blobMorph: {
          '0%, 100%': { borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' },
          '25%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 70% 60% 40% / 50% 60% 40% 60%' },
          '75%': { borderRadius: '70% 30% 40% 60% / 30% 40% 60% 70%' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'blob-morph': 'blobMorph 14s ease-in-out infinite',
        'blob-morph-slow': 'blobMorph 20s ease-in-out infinite reverse',
        'float': 'floatY 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
