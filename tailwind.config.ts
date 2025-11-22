import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f766e',
        accent: '#14b8a6',
        muted: '#f4f4f5',
      },
      boxShadow: {
        soft: '0 10px 40px rgba(15, 118, 110, 0.12)',
      },
      borderRadius: {
        xl: '1.25rem',
      }
    },
  },
  plugins: [],
};

export default config;
