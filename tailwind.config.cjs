/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'slate-950': '#020617', // jet black
        'slate-50': '#f8fafc', // soft off-white
        'slate-200': '#e2e8f0', // thin borders
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}