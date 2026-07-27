/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ridge: {
          50: "#eef4f0",
          100: "#d5e4db",
          500: "#2d5a45",
          700: "#1a3d2e",
          900: "#0f2419"
        },
        gold: {
          100: "#f5eed4",
          500: "#c9a227",
          700: "#8a7019",
          900: "#5c4a10"
        },
        stone: "#f7f5f0",
        ink: "#1a1816"
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["DM Sans", "Segoe UI", "system-ui", "sans-serif"]
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0, 0, 0, 0.15)"
      }
    }
  },
  plugins: []
};
