/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Valley Editorial
        moss: {
          50: "#f0f4f1",
          100: "#dfe8e2",
          500: "#3d5f50",
          700: "#243d32",
          900: "#1a2f26"
        },
        clay: {
          100: "#f0e8dc",
          500: "#a8895f",
          700: "#8f7149"
        },
        fog: "#eef1ee",
        paper: "#fbfaf7",
        // Classic (also used as fallback ink on Valley)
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
        ink: "#141816"
      },
      fontFamily: {
        display: ['"Source Serif 4"', "Georgia", "serif"],
        body: ["Instrument Sans", "Segoe UI", "system-ui", "sans-serif"]
      },
      boxShadow: {
        lift: "0 24px 48px rgba(26, 47, 38, 0.12)",
        soft: "0 10px 30px rgba(0, 0, 0, 0.15)"
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")"
      }
    }
  },
  plugins: []
};
