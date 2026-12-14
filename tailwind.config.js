/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: 'rgb(var(--bg-paper-rgb) / <alpha-value>)',
        cream: 'rgb(var(--bg-cream-rgb) / <alpha-value>)',
        card: 'rgb(var(--bg-card-rgb) / <alpha-value>)',
        wash: 'rgb(var(--bg-wash-rgb) / <alpha-value>)',
        ink: 'rgb(var(--text-ink-rgb) / <alpha-value>)',
        body: 'rgb(var(--text-body-rgb) / <alpha-value>)',
        whisper: 'rgb(var(--text-whisper-rgb) / <alpha-value>)',
        rule: 'var(--border-rule)',
        'rule-strong': 'var(--border-rule-strong)',
        gold: 'rgb(var(--accent-gold-rgb) / <alpha-value>)',
        cobalt: 'rgb(var(--accent-cobalt-rgb) / <alpha-value>)',
        vermilion: 'rgb(var(--accent-vermilion-rgb) / <alpha-value>)',
        sage: 'rgb(var(--accent-sage-rgb) / <alpha-value>)',
      },
      boxShadow: {
        book: 'var(--shadow-book)',
        float: 'var(--shadow-float)',
      },
    },
  },
  plugins: [],
};
