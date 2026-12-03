module.exports = {
  content: ['./index.html', './pwa.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '"Noto Sans TC"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      colors: {
        kmb: { red: '#e11d48', crimson: '#be123c', dark: '#0f172a', card: '#1e293b', elevated: '#263449' }
      }
    }
  }
};
