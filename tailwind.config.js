/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    fontSize: {
      base: '16px',
    },
    extend: {
      fontFamily: {
        sans: ['system-ui', 'ui-sans-serif', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f2f7ff',
          100: '#e0edff',
          200: '#bed7ff',
          300: '#93b8ff',
          400: '#5a8bff',
          500: '#3366ff',
          600: '#234ae0',
          700: '#1b38b3',
          800: '#192f8c',
          900: '#182a70',
        },
        accent: {
          500: '#22c1c3',
          600: '#1ba8aa',
        },
        dark: '#050816',
      },
      backgroundImage: {
        'gradient-radial':
          'radial-gradient(circle at top, rgba(51,102,255,0.35), transparent 60%)',
        'gradient-glass':
          'linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.04))',
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.18)',
        'glass-soft': '0 18px 60px rgba(15, 23, 42, 0.35)',
      },
      borderRadius: {
        glass: '24px',
      },
      backdropBlur: {
        glass: '18px',
      },
    },
  },
  plugins: [],
};


