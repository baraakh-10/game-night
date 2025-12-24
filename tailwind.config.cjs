/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        "mystic-bg": "#050816",
        "mystic-panel": "#0b1020",
        "mystic-accent": "#38bdf8",
        "mystic-accent-soft": "#22c55e",
        "mystic-danger": "#f97373"
      },
      fontFamily: {
        display: ["'Oswald'", "system-ui", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};


