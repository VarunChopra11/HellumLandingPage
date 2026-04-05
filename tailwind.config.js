/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'h-bg': '#080808',
        'h-gold': '#C8A96E',
        'h-text': '#F0EDE8',
        'h-muted': '#AAA299',
        'h-dim': '#6B6560',
        'h-border': '#1A1A1A',
        'h-border-strong': '#262626',
        'h-surface': '#0F0F0F',
        'h-surface-raised': '#131313',
        'h-deep': '#0A0A0A',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Space Grotesk', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      maxWidth: {
        site: '1280px',
      },
    },
  },
  plugins: [],
}
