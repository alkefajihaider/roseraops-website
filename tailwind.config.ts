import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F0',
        ink: '#10202B',
        muted: '#3F4E57',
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
      // Larger than Tailwind's defaults, so nothing on the site is hard to read on a phone.
      fontSize: {
        sm: ['1rem', '1.6'],
        base: ['1.125rem', '1.7'],
        lg: ['1.25rem', '1.65'],
        xl: ['1.375rem', '1.55'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,32,43,.05), 0 24px 50px -28px rgba(120,60,60,.35)',
      },
    },
  },
  plugins: [],
};

export default config;
