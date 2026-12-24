/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Colours are CSS variables, so light and dark are both set in src/index.css
      colors: {
        ground: 'var(--ground)',
        ink: 'var(--ink)',
        soft: 'var(--soft)',
        rule: 'var(--rule)',
        field: 'var(--field)',
        aqua: 'var(--aqua)',
        link: 'var(--link)',
        cable: 'var(--cable)',
        call: 'var(--call)',
        'call-ink': 'var(--call-ink)',
      },
      fontFamily: {
        display: ['"Red Hat Display Variable"', 'system-ui', 'sans-serif'],
        sans: ['"Red Hat Text Variable"', 'system-ui', 'sans-serif'],
        mono: ['"Red Hat Mono Variable"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '75rem' },
    },
  },
  plugins: [],
};
