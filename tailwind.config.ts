import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',   // indigo-500
        accent: '#34d399',    // emerald-400
        danger: '#f43f5e',    // rose-500
        surface: '#18181b',   // zinc-900
        card: '#27272a',      // zinc-800
        border: '#3f3f46',    // zinc-700
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
