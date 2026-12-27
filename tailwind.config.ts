import type { Config } from 'tailwindcss';

export default {
  // 여기 없는 폴더의 클래스는 CSS에 들어가지 않는다
  content: ['./index.html', './*.tsx', './constants.ts', './{components,content,game,screens}/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          blue: '#00f3ff',
          green: '#0aff0a',
          pink: '#ff00ff',
        },
        pitch: {
          dark: '#051c05', // Deep dark green
          light: '#0a2e0a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Black Ops One', 'cursive'],
        mono: ['Courier New', 'monospace'],
      },
      animation: {
        'tremble': 'tremble 0.5s ease-in-out infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fly-off': 'flyOff 0.8s forwards cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'fog-flow': 'fogFlow 20s linear infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'scope-slide': 'scopeSlide 2s ease-in-out infinite',
        'float-bob': 'floatBob 3s ease-in-out infinite',
        'explode-pop': 'explodePop 0.5s forwards ease-out',
      },
      keyframes: {
        tremble: {
          '0%, 100%': { transform: 'rotate(-1deg) translateX(-1px)' },
          '50%': { transform: 'rotate(1deg) translateX(1px)' },
        },
        flyOff: {
          '0%': { transform: 'scale(1) translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(0.5) translateY(-500px) rotate(1080deg)', opacity: '0' },
        },
        fogFlow: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '100% 0' },
        },
        glowPulse: {
          '0%, 100%': { filter: 'drop-shadow(0 0 5px rgba(0, 243, 255, 0.5))' },
          '50%': { filter: 'drop-shadow(0 0 15px rgba(0, 243, 255, 0.9))' },
        },
        floatBob: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-15px) rotate(1deg)' },
        },
        explodePop: {
          '0%': { transform: 'scale(1)', opacity: '1', filter: 'brightness(1)' },
          '30%': { transform: 'scale(1.5)', filter: 'brightness(2) hue-rotate(-30deg)' },
          '100%': { transform: 'scale(0)', opacity: '0', filter: 'brightness(3)' },
        }
      }
    },
  },
} satisfies Config;
