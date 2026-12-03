/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0F2A4A', deep: '#08172D' },
        emerald: { DEFAULT: '#10B981', dark: '#047857' },
        gold: { DEFAULT: '#D4A017', dark: '#A67C00' },
        canvas: '#F7F8FA',
        ink: '#111827',
        muted: '#6B7280',
        danger: '#DC2626',
        warning: '#F59E0B',
        line: '#E5E7EB',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      borderRadius: { card: '14px' },
      boxShadow: { card: '0 1px 2px rgba(15,42,74,.06), 0 4px 16px rgba(15,42,74,.06)' },
    },
  },
  plugins: [],
};
