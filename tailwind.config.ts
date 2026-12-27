import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F0',
        ink: '#10202B',
        muted: '#4F5F68',
        line: '#E6DDD3',
        mist: '#EEF2F0',
        sage: '#AFC7B5',
        emerald: '#2F6F5E',
        forest: '#235446',
        rose: '#D8A7A7',
        blush: '#F9E9E6',
        clay: '#985252',
        gold: '#D9B56D',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,32,43,.05), 0 24px 50px -28px rgba(120,60,60,.35)',
      },
    },
  },
  plugins: [],
};

export default config;
