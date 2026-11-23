/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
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
          DEFAULT: '#E8590C',
          50: '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#E8590C',
          600: '#C2410C',
          700: '#9A3412',
          glow: 'rgba(232, 89, 12, 0.25)',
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
        }
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Space Grotesk"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glow-saffron': '0 0 50px -10px rgba(232, 89, 12, 0.45)',
        'glow-forest': '0 0 60px -15px rgba(13, 32, 24, 0.5)',
        'paper-sm': '0 1px 3px rgba(13, 32, 24, 0.04), 0 1px 2px rgba(13, 32, 24, 0.02)',
        'paper-md': '0 4px 20px -2px rgba(13, 32, 24, 0.06), 0 2px 6px -1px rgba(13, 32, 24, 0.03)',
        'paper-lg': '0 12px 36px -4px rgba(13, 32, 24, 0.08), 0 4px 12px -2px rgba(13, 32, 24, 0.04)',
        'paper-xl': '0 24px 64px -12px rgba(13, 32, 24, 0.12), 0 8px 24px -4px rgba(13, 32, 24, 0.06)',
      },
      backgroundImage: {
        'paper-gradient': 'linear-gradient(180deg, #FDFCF9 0%, #FAF8F5 50%, #F5F2EB 100%)',
        'forest-gradient': 'radial-gradient(circle at 50% 20%, #16382B 0%, #0D2018 70%, #06130D 100%)',
        'voice-aura': 'radial-gradient(circle at center, rgba(232, 89, 12, 0.18) 0%, rgba(232, 89, 12, 0.04) 50%, transparent 75%)',
        'mesh-glow': 'radial-gradient(at 0% 0%, rgba(232, 89, 12, 0.08) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(20, 68, 50, 0.1) 0px, transparent 50%)',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'spin-slow': 'spin 24s linear infinite',
        'wave-bar': 'waveBar 1.2s ease-in-out infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.04)', opacity: '1' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        waveBar: {
          '0%, 100%': { height: '14%' },
          '50%': { height: '88%' },
        }
      }
    },
  },
  plugins: [],
}
