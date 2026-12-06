/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        evergreen: {
          DEFAULT: '#874812',
          dark: '#6e380b',
          hover: '#753c0d',
          muted: '#A46116',
          light: '#FAF4EB',
        },
        surface: {
          main: '#FDFBF7',
          card: '#FFFFFF',
          secondary: '#FAF4EB',
        },
        brass: {
          DEFAULT: '#A46116',
          hover: '#874812',
          light: '#FAF4EB',
        },
        content: {
          primary: '#2B2118',
          secondary: '#66574A',
          muted: '#8F7F72',
        },
        line: {
          DEFAULT: '#EAE1D3',
          active: '#A46116',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Anek Tamil"', '"Noto Sans Tamil"', 'system-ui', '-apple-system', 'sans-serif'],
        tamil: ['"Anek Tamil"', '"Noto Sans Tamil"', '"Plus Jakarta Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
