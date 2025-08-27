/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3B82F6",   // Azul eléctrico principal
          dark: "#1E40AF",      // Variante más oscura
        },
        accent: {
          DEFAULT: "#F97316",   // Naranja neón
          light: "#FB923C",     // Variante clara
        },
        background: {
          DEFAULT: "#0B1120",   // Fondo global (oscuro futurista)
          card: "#1E293B",      // Fondo de tarjetas
        },
      },
    },
  },
  plugins: [],
};