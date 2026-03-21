/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
          soft: '#dbeafe',
        },
      },
      boxShadow: {
        card: '0 20px 45px -28px rgba(15, 23, 42, 0.28)',
      },
      maxWidth: {
        shell: '1280px',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
