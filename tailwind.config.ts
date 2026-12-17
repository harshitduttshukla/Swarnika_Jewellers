import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#6E1423',
          dark: '#4A0D18',
        },
        gold: {
          DEFAULT: '#B08A3E',
          hover: '#9A7733',
          light: '#D9BC7A',
        },
        cream: '#FAF6F0',
        sand: '#F3EBDD',
        ink: '#2B1D16',
        muted: '#6B5B4E',
        silver: {
          DEFAULT: '#8E959C',
          bg: '#F2F3F4',
          ink: '#373D44',
        },
        emerald: '#1F4D3A',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        devanagari: ['var(--font-devanagari)', 'serif'],
      },
      boxShadow: {
        luxury: '0 10px 40px -12px rgba(110, 20, 35, 0.12)',
        gold: '0 6px 24px -6px rgba(176, 138, 62, 0.32)',
      },
    },
  },
  plugins: [],
};

export default config;
