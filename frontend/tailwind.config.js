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
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Syne', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Primary background layers
        dark: {
          50:  '#f0f4ff',
          100: '#e2e8f0',
          200: '#94a3b8',
          300: '#64748b',
          400: '#2a3a55',
          500: '#1e2d47',
          600: '#1a2236',
          700: '#111827',
          800: '#0d1120',
          900: '#080b14',
        },
        // Accent purple
        accent: {
          DEFAULT: '#7c5cfc',
          50:  '#f3f0ff',
          100: '#e9e3fe',
          200: '#d4cafd',
          300: '#b3a4fb',
          400: '#9074f9',
          500: '#7c5cfc',
          600: '#6b4fe8',
          700: '#5a3fd0',
          800: '#4a33a8',
          900: '#3d2d87',
        },
        // Accent blue
        blue: {
          accent: '#5b8af0',
          light:  '#38bdf8',
        },
        success: '#10b981',
        warning: '#f59e0b',
        danger:  '#ef4444',
      },
      boxShadow: {
        'card':    '0 0 0 1px rgba(124,92,252,0.15), 0 8px 32px rgba(0,0,0,0.4)',
        'glow':    '0 8px 24px rgba(124,92,252,0.35)',
        'glow-sm': '0 4px 12px rgba(124,92,252,0.3)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.4s ease both',
        'fade-in':    'fadeIn 0.3s ease both',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
      borderRadius: {
        'xl2': '1.25rem',
        'xl3': '1.5rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'accent-gradient': 'linear-gradient(135deg, #7c5cfc, #5b8af0)',
        'page-gradient':   'radial-gradient(ellipse at 30% 50%, rgba(124,92,252,0.1) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(56,189,248,0.07) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
}
