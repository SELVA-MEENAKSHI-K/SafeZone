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
        primary: {
          DEFAULT: '#2563eb', // Royal Blue / Deep Blue
          dark: '#1d4ed8',
          light: '#60a5fa',
        },
        secondary: {
          DEFAULT: '#0d9488', // Teal
          dark: '#0f766e',
          light: '#2dd4bf',
        },
        accent: {
          DEFAULT: '#06b6d4', // Cyan
          dark: '#0891b2',
          light: '#22d3ee',
        },
        success: '#10b981', // Green
        warning: '#f59e0b', // Amber/Orange
        danger: '#ef4444', // Red
        darkbg: {
          DEFAULT: '#0b0f19', // Dark navy backgrounds
          card: '#161e2e',
          border: '#1f2937',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
