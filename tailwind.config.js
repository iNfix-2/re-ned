const themed = (name, dark) => `rgb(var(--${name}, ${dark}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        page: themed('page', '0 0 0'),
        card: themed('card', '10 10 10'),
        foreground: themed('foreground', '255 255 255'),
        copy: themed('copy', '212 212 216'),
        muted: themed('muted', '161 161 170'),
        ink: { DEFAULT: themed('page', '0 0 0'), card: themed('card', '10 10 10') },
        accent: {
          DEFAULT: themed('action', '29 78 216'),
          bright: themed('link', '59 130 246'),
          navy: '#002039',
          wash: 'var(--wash, rgb(59 130 246 / 0.10))',
        },
        mist: '#F4F6F9',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Agdasima', 'Impact', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Agdasima', 'Impact', 'sans-serif']
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'radar-sweep': 'radar 8s linear infinite',
        'step-in': 'stepIn 300ms ease-out',
      },
      keyframes: {
        stepIn: {
          '0%': { opacity: '0', transform: 'translateX(12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        radar: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      }
    },
  },
  plugins: [],
}
