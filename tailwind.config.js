/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        fm: {
          bg: '#0B0F0E',
          surface: 'rgba(18,26,24,0.65)',
          'surface-solid': '#121A18',
          border: 'rgba(255,255,255,0.08)',
          neon: '#39FF14',
          blue: '#00A3FF',
          text: '#E8F4EF',
          muted: '#7C9189',
          danger: '#FF5C5C',
          warn: '#FFB23F',
        },
      },
    },
  },
  plugins: [],
}
