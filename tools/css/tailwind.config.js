// Mesma configuração que ficava no <script> do index.html quando o Tailwind rodava no navegador (CDN).
module.exports = {
  content: ['../../index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['"Averia Libre"', 'ui-sans-serif', 'system-ui', 'sans-serif'], titulo: ['"Sofia Sans Condensed"', '"Averia Libre"', 'sans-serif'] },
      colors: { brand: { DEFAULT: 'rgb(var(--mf-brand-rgb, 252 79 0) / <alpha-value>)', 700: 'rgb(var(--mf-brand-700-rgb, 194 59 0) / <alpha-value>)', 100: 'rgb(var(--mf-brand-100-rgb, 255 211 191) / <alpha-value>)', 50: 'rgb(var(--mf-brand-50-rgb, 255 241 234) / <alpha-value>)' } }
    }
  }
};
