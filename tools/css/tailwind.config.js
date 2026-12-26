// Mesma configuração que ficava no <script> do index.html quando o Tailwind rodava no navegador (CDN).
module.exports = {
  content: ['../../index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['"Averia Libre"', 'ui-sans-serif', 'system-ui', 'sans-serif'], titulo: ['"Sofia Sans Condensed"', '"Averia Libre"', 'sans-serif'] },
      colors: { brand: { DEFAULT: '#FC4F00', 700: '#C23B00', 100: '#FFD3BF', 50: '#FFF1EA' } }
    }
  }
};
