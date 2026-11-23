/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316', // Indian warm terracotta / marigold orange
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        worker: {
          light: '#f0fdf4',
          border: '#86efac',
          accent: '#16a34a', // Trustworthy green
        },
        navy: {
          900: '#0f172a',
          800: '#1e293b',
          700: '#334155',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'touch': '0 4px 20px -2px rgba(0, 0, 0, 0.1), 0 2px 6px -1px rgba(0, 0, 0, 0.06)',
        'mic': '0 0 0 8px rgba(249, 115, 22, 0.25), 0 0 0 16px rgba(249, 115, 22, 0.12)',
        'mic-active': '0 0 0 10px rgba(239, 68, 68, 0.3), 0 0 0 20px rgba(239, 68, 68, 0.15)',
      },
      keyframes: {
        pulseSlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.08)', opacity: '0.85' },
        },
        ripple: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        waveform: {
          '0%, 100%': { height: '12px' },
          '50%': { height: '42px' },
        }
      },
      animation: {
        'pulse-slow': 'pulseSlow 2s ease-in-out infinite',
        'ripple': 'ripple 1.5s cubic-bezier(0, 0.2, 0.8, 1) infinite',
        'wave': 'waveform 1s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
