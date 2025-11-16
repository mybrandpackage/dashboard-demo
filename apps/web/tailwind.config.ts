import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f6ff',
          100: '#e0e7ff',
          500: '#4f46e5',
          600: '#4338ca',
          800: '#312e81',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
