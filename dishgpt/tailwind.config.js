/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F8F3EA",
          dark: "#F0E9DA"
        },
        forest: {
          DEFAULT: "#1F3B2C",
          light: "#2E5241",
          dark: "#132821"
        },
        clay: {
          DEFAULT: "#E8875B",
          light: "#F2AC85",
          dark: "#C96A40"
        },
        sage: {
          DEFAULT: "#A9C3A0",
          light: "#D3E4CC"
        },
        ink: "#14140F",
        alert: {
          green: "#3F8B4C",
          yellow: "#D69A2D",
          red: "#D2593F"
        }
      },
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"]
      },
      borderRadius: {
        chip: "999px",
        card: "1.25rem"
      },
      boxShadow: {
        soft: "0 8px 24px -12px rgba(20, 20, 15, 0.18)",
        chip: "0 2px 8px -2px rgba(20, 20, 15, 0.15)"
      }
    },
  },
  plugins: [],
}
