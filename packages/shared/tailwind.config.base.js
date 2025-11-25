/**
 * Base Tailwind Config for Etelios Design System
 * This can be extended by individual packages
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        etelios: {
          primary: '#2563EB',
          'primary-dark': '#1E40AF',
          'primary-light': '#60A5FA',
        },
        semantic: {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          critical: '#DC2626',
          info: '#3B82F6',
        },
        status: {
          draft: '#9CA3AF',
          pending: '#F59E0B',
          assigned: '#3B82F6',
          accepted: '#8B5CF6',
          inprogress: '#10B981',
          onhold: '#F59E0B',
          completed: '#10B981',
          rejected: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular'],
      },
      animation: {
        'fade-in': 'fadeIn 0.18s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
}

