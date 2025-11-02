/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 4s ',
      },

      gridTemplateColumns:{
        'custom-1':'0.5fr 2fr 1fr 1fr 2fr 2fr 1fr',
        'custom-2':'1fr 2fr 1fr',
      },
    },
  },
  plugins: [
    require('daisyui'), 
  ],
  daisyui: {
    themes:['light'],
  },
}

