import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#10202B',
        muted: '#53636B',
        line: '#DBE2DF',
        soft: '#F1F5F3',
        pine: '#14473B',
        action: '#1F6553',
        rose: '#A63A50',
        blush: '#FBE9EC',
        petal: '#F0B4C0',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: { content: '1240px' },
    },
  },
  plugins: [],
};

export default config;
