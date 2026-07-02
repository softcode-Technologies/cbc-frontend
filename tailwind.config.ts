import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette sourced from "REINVENTING YOURSELF.pptx":
        // deep royal blue #003399 (dominant) + bright yellow/lime accents
        // (#FFFF00 / #E6FF2A) on white. Class names kept as navy/gold so the
        // whole UI inherits the new colours.
        navy: {
          DEFAULT: "#003399", // deck primary
          50: "#eef3fc",
          100: "#d3e0f7",
          600: "#0a45b0",
          700: "#002f8a",
          800: "#002774",
          900: "#001f5e",
        },
        gold: {
          // Yellow/lime accent. Bright shades (400/500) for use on the blue and
          // as button fills; darker 600/700 kept legible as text on white.
          DEFAULT: "#ffe600",
          50: "#fdffe1",
          100: "#f6ffb3",
          400: "#e6ff2a", // deck lime — pops on royal blue
          500: "#ffe600", // vivid yellow — button fills (with navy text)
          600: "#7a6b00", // dark yellow — accent text/links on white
          700: "#5c5000",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        prose: "70ch",
      },
    },
  },
  plugins: [],
};

export default config;
