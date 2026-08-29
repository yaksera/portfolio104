/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        xtreme: {
          // the can's royal blue and the accents printed on it
          blue: "#1E2FA0",
          light: "#2E42CD",
          deep: "#111C6E",
          ink: "#0A1240",
          red: "#E4141C",
          "red-dark": "#B70F16",
          yellow: "#FFD500",
          paper: "#F4F6FF",
          steel: "#B9C3EC",
        },
      },
      fontFamily: {
        sans: ["var(--font-alpino)", "sans-serif"],
      },
      keyframes: {
        "slide-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        "slide-left": "slide-left 3s linear infinite",
        "spin-slow": "spin 6s linear infinite",
      },
    },
  },
};
