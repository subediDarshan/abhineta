module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'film-black': '#0a0a0a',
        'film-dark': '#141414',
        'film-card': '#1a1a1a',
        gold: '#D4AF37',
        'gold-light': '#E8C84A',
        crimson: '#C41E3A',
        muted: '#6b7280'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif']
      },
      boxShadow: {
        spotlight: '0 0 120px rgba(212, 175, 55, 0.16)',
        card: '0 20px 80px rgba(0, 0, 0, 0.45)'
      },
      animation: {
        grain: 'grain 8s steps(10) infinite',
        glow: 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '20%': { transform: 'translate(-5%, 5%)' },
          '40%': { transform: 'translate(5%, -10%)' },
          '60%': { transform: 'translate(-10%, 10%)' },
          '80%': { transform: 'translate(10%, 5%)' }
        },
        glow: {
          from: { boxShadow: '0 0 0 rgba(212, 175, 55, 0.15)' },
          to: { boxShadow: '0 0 20px rgba(212, 175, 55, 0.35)' }
        }
      }
    }
  },
  plugins: []
};
