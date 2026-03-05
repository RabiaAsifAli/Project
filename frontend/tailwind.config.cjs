/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff2eb",
          100: "#ffd8c4",
          300: "#ff9f73",
          500: "#f97345",
          600: "#e95f2f",
          700: "#c9471f",
          900: "#71240f"
        },
        sand: {
          50: "#fff9f4",
          100: "#f8eadd",
          200: "#f2dcc6"
        },
        accent: {
          500: "#0f766e",
          600: "#0c5f58"
        }
      },
      boxShadow: {
        card: "0 18px 42px rgba(249, 115, 69, 0.17)",
        glow: "0 12px 30px rgba(15, 118, 110, 0.26)"
      }
    }
  },
  plugins: []
};
