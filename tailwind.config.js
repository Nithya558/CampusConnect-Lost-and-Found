/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dbe4f0',
          200: '#bccfe3',
          300: '#8fadd0',
          400: '#5c85ba',
          500: '#3a66a3',
          600: '#2c5089',
          700: '#254170',
          800: '#1e2f4d',
          900: '#16213a',
          950: '#0d1424',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(13, 20, 36, 0.06), 0 6px 20px rgba(13, 20, 36, 0.06)',
        'card-hover': '0 4px 8px rgba(13, 20, 36, 0.08), 0 12px 32px rgba(13, 20, 36, 0.12)',
      },
    },
  },
  plugins: [],
};
