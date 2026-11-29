/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#050b1f',
          900: '#071029',
          850: '#0a1535',
          800: '#0c1a40',
          750: '#111827',
          700: '#1e293b',
        },
        brand: {
          emerald: '#10b981',
          teal: '#1fc9a6',
          amber: '#f59e0b',
          gold: '#fbbf24',
          cyan: '#06b6d4',
          purple: '#8b5cf6',
          violet: '#6d3fe0',
          blue: '#2563eb',
        }
      },
      fontFamily: {
        sans: ['Cairo', 'Noto Sans Arabic', 'Segoe UI', 'Tahoma', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
