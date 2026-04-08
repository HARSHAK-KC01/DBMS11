/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Sora", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.05), 0 20px 40px rgba(12,20,36,0.38)",
        neon: "0 0 32px rgba(46, 217, 255, 0.3)",
      },
      colors: {
        ink: "#0A0A0A",
        snow: "#FFFFFF",
        ice: "#2ED9FF",
        electric: "#4C8BFF",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
