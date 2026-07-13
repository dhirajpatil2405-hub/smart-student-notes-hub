/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0F1720',
          900: '#161F2B',
          800: '#1F2B3A',
          700: '#2C3B4E',
        },
        paper: {
          50: '#FBF9F4',
          100: '#F5F1E8',
          200: '#EAE3D3',
        },
        amber: {
          400: '#E8A94C',
          500: '#DB9530',
          600: '#B87620',
        },
        moss: {
          400: '#7FA88F',
          500: '#5C8B72',
        },
        rust: {
          400: '#C86B4A',
          500: '#B0553A',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
