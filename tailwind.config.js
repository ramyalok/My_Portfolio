/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { bg: 'var(--bg)', card: 'var(--card)', line: 'var(--line)', fg: 'var(--fg)', muted: 'var(--muted)', accent: '#4f8cff', violet: '#8b5cf6' },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
