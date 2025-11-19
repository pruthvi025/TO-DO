import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: ['index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(240 10% 3.9%)',
        foreground: 'hsl(0 0% 98%)',
        muted: 'hsl(240 3.7% 15.9%)',
        card: 'hsl(240 3.7% 10%)',
        accent: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a'
        }
      },
      boxShadow: {
        glass: '0 10px 40px rgba(0,0,0,0.4) inset, 0 10px 40px rgba(0,0,0,0.25)'
      }
    }
  },
  plugins: [],
} satisfies Config
