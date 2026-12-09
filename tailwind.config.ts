import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05070c',
          900: '#080b12',
          850: '#0b0f18',
          800: '#0e131d',
          700: '#151b27',
          600: '#1d2532',
          500: '#2a3444',
        },
        paper: '#e8ecf4',
        muted: '#94a3b8',
        electric: '#2f7bff',
        spark: '#ffd166',
        water: '#38bdf8',
        chill: '#67e8f9',
        hot: '#fb923c',
        heat: '#ef4444',
        mech: '#34d399',
        signal: '#a78bfa',
      },
      fontFamily: {
        sans: ['var(--font-cairo)', 'system-ui', 'sans-serif'],
        display: ['var(--font-plex)', 'var(--font-cairo)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 24px 80px -32px rgba(0,0,0,0.85)',
        glow: '0 0 40px -12px rgba(47,123,255,0.55)',
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.07) 1px, transparent 1px)',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      },
      animation: {
        shimmer: 'shimmer 2.4s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
