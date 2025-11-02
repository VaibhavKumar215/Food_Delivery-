/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      gridTemplateColumns:{
        'custom':'0.5fr 2fr 1fr 1fr 1fr',
        'custom1':'1fr 3fr 1fr ',
        'custom2':'1fr 2fr 1fr'
        },
      }
    },
  plugins: [
    require('daisyui'),
  ],
  daisyui: {
    themes:['light'],
  },
}

