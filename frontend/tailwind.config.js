/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        felt: {
          DEFAULT: "#0f503a",
          dark: "#0A2A20",
          light: "#175C45",
        },
        parchment: "#FAF6ED",
        ink: "#1C1B19",
        ember: "#A8322D",
        gold: {
          DEFAULT: "#C9A227",
          light: "#E6C866",
          dark: "#8F701A",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        card: "0 2px 6px rgba(0,0,0,0.35), 0 1px 2px rgba(0,0,0,0.25)",
        "card-hover": "0 6px 16px rgba(0,0,0,0.45)",
      },
      keyframes: {
        riffle: {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "1" },
          "35%": { transform: "translateY(-10px) rotate(-4deg)", opacity: "0.5" },
          "70%": { transform: "translateY(4px) rotate(3deg)", opacity: "0.85" },
          "100%": { transform: "translateY(0) rotate(0deg)", opacity: "1" },
        },
        dealIn: {
          "0%": { transform: "translateY(12px) scale(0.94)", opacity: "0" },
          "100%": { transform: "translateY(0) scale(1)", opacity: "1" },
        },
      },
      animation: {
        riffle: "riffle 420ms ease-in-out",
        dealIn: "dealIn 320ms cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
