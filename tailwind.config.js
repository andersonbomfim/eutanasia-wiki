export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Base
        'dark-bg': '#0B0E13',
        'dark-card': '#0F141B',
        'dark-card-2': '#121924',
        'dark-border': '#1E2633',

        // Utility tones
        'ink': '#D1D5DB',
        'muted': '#9CA3AF',
        'dim': '#6B7280',

        // Overlays
        'dark-overlay': 'rgba(0,0,0,0.62)',
        'dark-overlay-2': 'rgba(0,0,0,0.42)',
      },
      boxShadow: {
        'deep': '0 18px 55px rgba(0,0,0,0.62)',
        'lift': '0 14px 40px rgba(0,0,0,0.55)',
      },
      transitionTimingFunction: {
        'snappy': 'cubic-bezier(.2,.8,.2,1)',
      },
    }
  },
  plugins: []
}
