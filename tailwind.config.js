/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        sand: {
          50: '#fcfbf9',
          100: '#f7f4ec',
          200: '#efe6d3',
          300: '#e5d3b1',
          400: '#dac196',
          500: '#c5a36f',
          600: '#aa8455',
          700: '#8c6846',
          800: '#73543d',
          900: '#5e4634',
          DEFAULT: '#f7f4ec', // Warm Beige base
        },
        charcoal: {
          DEFAULT: '#2D2D2D', // Deep Charcoal
          50: '#f2f2f2',
          100: '#e6e6e6',
          200: '#cccccc',
          300: '#b3b3b3',
          400: '#999999',
          500: '#808080',
          600: '#666666',
          700: '#4d4d4d',
          800: '#2D2D2D',
          900: '#1a1a1a',
        },
        terracotta: {
          DEFAULT: '#C05621',
          50: '#fdf7f5',
          100: '#faefe9',
          200: '#f5dccf',
          300: '#efc1ad',
          400: '#e79d7e',
          500: '#de7a56',
          600: '#d05b32',
          700: '#ae4623',
          800: '#8f3b20',
          900: '#75331e',
        },
        olive: {
          DEFAULT: '#556B2F',
          50: '#f6f8f4',
          100: '#eaf0e6',
          200: '#d5e0cc',
          300: '#b6c9a7',
          400: '#92ad7d',
          500: '#739158',
          600: '#587440',
          700: '#475d35',
          800: '#3a4a2d',
          900: '#313e28',
        },
        sage: {
            DEFAULT: '#8DA399',
        },
        gold: {
          DEFAULT: '#D4AF37',
          50: '#fbf8e8',
          100: '#f5efcc',
          200: '#ebde99',
          300: '#e0cc66',
          400: '#d4af37',
          500: '#b89225',
          600: '#947118',
          700: '#735411',
          800: '#614613',
          900: '#523c14',
        },
        bronze: {
          DEFAULT: '#CD7F32',
          50: '#fbf4ed',
          100: '#f6e7db',
          200: '#ebcdb6',
          300: '#dfb290',
          400: '#cd7f32',
          500: '#b06520',
          600: '#8e4d17',
          700: '#733d14',
          800: '#613615',
          900: '#513016',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        display: ['"Cinzel"', 'serif'], // Added for the ornate logo style if available, or fallback to serif
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #F9F295 0%, #E0AA3E 20%, #E0AA3E 50%, #B88A44 100%)',
      }
    },
  },
  plugins: [],
};
