/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'game-bg': '#0f172a',
        'game-card': '#1e293b',
        'neon-blue': '#3b82f6',
        'neon-pink': '#ec4899',
        'neon-green': '#10b981',
        'neon-yellow': '#f59e0b',
        'neon-purple': '#a855f7',
        'neon-red': '#ef4444'
      },
      animation: {
        'pulse-fast': 'pulse 0.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 3s linear infinite'
      }
    }
  },
  plugins: []
};