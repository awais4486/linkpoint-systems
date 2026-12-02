/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#060913',
        surface: '#0D1322',
        cyan: '#06B6D4',
        cobalt: '#3B82F6',
        telemetry: '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"SFMono-Regular"', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 32px rgba(6, 182, 212, 0.22)',
      },
    },
  },
  plugins: [],
}
