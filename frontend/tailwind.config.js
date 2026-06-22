/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14213D",
          light: "#1F2E54",
          dark: "#0B1426",
        },
        paper: "#F7F5F1",
        gold: {
          DEFAULT: "#E3B23C",
          dark: "#C99425",
          light: "#F1D89B",
        },
        slate: {
          ink: "#2B2D42",
        },
        status: {
          applied: "#6B7280",
          screening: "#C9892B",
          interview: "#3B6E9E",
          offer: "#2F855A",
          rejected: "#B0413E",
        },
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 33, 61, 0.06), 0 4px 12px rgba(20, 33, 61, 0.05)",
      },
    },
  },
  plugins: [],
};
