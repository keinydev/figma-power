import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        secondary: {
          50: "#f8fafc",
          500: "#64748b",
          600: "#475569",
        },
        accent: {
          DEFAULT: "#caf300",
          light: "#d4ff00",
          dark: "#536600",
          darker: "#171e00",
          muted: "rgba(202, 243, 0, 0.2)",
        },
        dark: {
          DEFAULT: "#191c1e",
          text: "#e0e3e5",
          muted: "rgba(224, 227, 229, 0.6)",
          subtle: "rgba(224, 227, 229, 0.8)",
        },
        olive: {
          DEFAULT: "#444932",
          dark: "#3e4c00",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
      },
      borderRadius: {
        "4xl": "1.5rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
