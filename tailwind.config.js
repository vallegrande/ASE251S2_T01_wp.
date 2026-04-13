/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./templates/**/*.html",
    "./static/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      // === AGREGAMOS ESTO PARA EL ESPACIADO ===
      letterSpacing: {
        'premium': '.25em',
      }
    },
  },
  plugins: [],
}