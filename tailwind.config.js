const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Set once for light and once for dark in src/index.css
      colors: { bg: v('bg'), panel: v('panel'), line: v('line'), text: v('text'), muted: v('muted'), accent: v('accent'), accent2: v('accent2'), hue: v('hue') },
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { page: '76rem' },
    },
  },
  plugins: [],
};
