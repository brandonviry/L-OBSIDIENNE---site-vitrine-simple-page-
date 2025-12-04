/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Palette Principale
        'charbon-profond': '#1A1614',
        'pierre-mouillee': '#2B2623',
        'laiton-dore': '#B8935E',

        // Palette Secondaire
        'gris-pierre': '#4A4540',
        'or-vieilli': '#D4B896',
        'blanc-casse': '#F5F1ED',

        // Nuances
        'noir-absolu': '#000000',
        'charbon-clair': '#403A36',
        'laiton-fonce': '#8C693F',
      },
      fontFamily: {
        'heading': ['"Playfair Display"', 'Georgia', 'serif'],
        'body': ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        'accent': ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      fontSize: {
        'hero': '4.5rem',
      },
      letterSpacing: {
        'tight': '-0.02em',
        'wide': '0.02em',
        'wider': '0.05em',
        'widest': '0.1em',
      },
    },
  },
  plugins: [],
}
