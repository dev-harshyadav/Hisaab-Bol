/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Hisaab Bol Editorial Brand Palette
        hisaab: {
          bg: '#F8F5EC',          // Warm ivory background
          primary: '#10271F',     // Deep forest green
          secondary: '#E85B27',   // Burnt orange
          accent: '#F6A84B',      // Subtle warm gold
          text: '#17221D',        // Deep ink text
          muted: '#88857D',       // Warm grey/sage
          dark: '#071E17',        // Near-black forest dark section
          darker: '#04120E',
          card: '#FDFBF7',
          border: '#E8E2D5',
          borderDark: '#1E3B30',
        },
        // Core functional paper & ink tones
        paper: {
          light: '#FDFCF9',
          base: '#FAF8F5',
          soft: '#F5F2EB',
          subtle: '#EFEAE2',
          border: '#E5DFD5',
        },
        ink: {
          950: '#06130D',
          900: '#0D2018',
          850: '#11281E',
          800: '#163327',
          700: '#1E4334',
          600: '#2A5C47',
          500: '#3D7960',
          400: '#5A997D',
          300: '#8BBBA5',
          200: '#C2DDD0',
          100: '#E4EFE9',
          50: '#F3F8F5',
        },
        saffron: {
          DEFAULT: '#E85B27',
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#E85B27',
          600: '#C2410C',
          700: '#9A3412',
          glow: 'rgba(232, 91, 39, 0.25)',
        },
        sage: {
          50: '#F5F7F5',
          100: '#E7ECE8',
          200: '#D2DDD5',
          300: '#B6C8BC',
          400: '#8FAAA9',
          500: '#5C7E6A',
          700: '#344F41',
          900: '#1B2E24',
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Grotesk"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'hisaab-sm': '0 1px 3px rgba(16, 39, 31, 0.05), 0 1px 2px rgba(16, 39, 31, 0.03)',
        'hisaab-md': '0 4px 20px -2px rgba(16, 39, 31, 0.08), 0 2px 6px -1px rgba(16, 39, 31, 0.04)',
        'hisaab-lg': '0 16px 40px -6px rgba(16, 39, 31, 0.12), 0 6px 16px -3px rgba(16, 39, 31, 0.06)',
        'hisaab-xl': '0 24px 60px -12px rgba(16, 39, 31, 0.18), 0 12px 28px -6px rgba(16, 39, 31, 0.08)',
        'paper-sm': '0 1px 3px rgba(16, 39, 31, 0.04), 0 1px 2px rgba(16, 39, 31, 0.02)',
        'paper-md': '0 4px 20px -2px rgba(16, 39, 31, 0.06), 0 2px 6px -1px rgba(16, 39, 31, 0.03)',
        'paper-lg': '0 12px 36px -4px rgba(16, 39, 31, 0.08), 0 4px 12px -2px rgba(16, 39, 31, 0.04)',
        'paper-xl': '0 24px 64px -12px rgba(16, 39, 31, 0.12), 0 8px 24px -4px rgba(16, 39, 31, 0.06)',
        'glow-orange': '0 0 50px -10px rgba(232, 91, 39, 0.45)',
        'glow-green': '0 0 60px -15px rgba(16, 39, 31, 0.55)',
        'glow-gold': '0 0 40px -8px rgba(246, 168, 75, 0.35)',
        'glow-saffron': '0 0 50px -10px rgba(232, 91, 39, 0.45)',
        'glow-forest': '0 0 60px -15px rgba(16, 39, 31, 0.55)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 2s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'orbit-slow': 'orbit 20s linear infinite',
      },
    },
  },
  plugins: [],
}
