import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
      },
      colors: {
        background: 'var(--background)',
        surface: 'var(--surface)',
        foreground: 'var(--foreground)',
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted)',
        },
        border: 'var(--border)',
        primary: {
          DEFAULT: 'var(--primary)',
          soft: 'var(--primary-soft)',
          foreground: '#FFFFFF',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: '#FFFFFF',
        },
        warning: 'var(--warning)',
        danger: 'var(--danger)',
      },
      borderRadius: {
        DEFAULT: '12px',
        card: '16px',
        btn: '10px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(11, 11, 18, 0.04), 0 4px 12px rgba(11, 11, 18, 0.03)',
        elevated: '0 2px 6px rgba(11, 11, 18, 0.04), 0 12px 32px rgba(11, 11, 18, 0.07)',
        glow: '0 0 0 1px rgba(91, 61, 245, 0.14), 0 12px 36px -8px rgba(91, 61, 245, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
