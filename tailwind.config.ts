import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#181425',
        cream: '#fff7ed',
        coral: '#ff6b4a',
        lilac: '#8c6bff',
        mint: '#82e0c4',
      },
      boxShadow: {
        soft: '0 24px 80px rgba(40, 31, 84, 0.14)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
