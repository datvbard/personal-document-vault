import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist-sans)"],
        mono: ["var(--font-geist-mono)"],
      },
      colors: {
        // Custom vault brand colors
        vault: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
          950: "#042f2e",
        },
      },
      backgroundImage: {
        // Primary gradient - Sky to Cyan to Teal
        "gradient-primary": "linear-gradient(to right, #0ea5e9, #06b6d4, #14b8a6)",
        // Radial gradient for background effects
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        // Conic gradient for spinner/loader effects
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        // Shimmer effect for loading states
        shimmer: "shimmer 2s linear infinite",
        // Glow pulse effect
        glow: "glow 2s ease-in-out infinite alternate",
        // Fade in animation
        "fade-in": "fade-in 0.5s ease-out",
        // Slide up animation
        "slide-up": "slide-up 0.5s ease-out",
        // Aurora background effect
        aurora: "aurora 60s linear infinite",
        // Gradient border animation
        "gradient-x": "gradient-x 3s ease infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(14, 165, 233, 0.3)" },
          "100%": { boxShadow: "0 0 30px rgba(6, 182, 212, 0.5)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        aurora: {
          from: { backgroundPosition: "50% 50%, 50% 50%" },
          to: { backgroundPosition: "350% 50%, 350% 50%" },
        },
        "gradient-x": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      boxShadow: {
        // Glow shadows for accent elements
        "glow-sky": "0 0 20px rgba(14, 165, 233, 0.3)",
        "glow-cyan": "0 0 20px rgba(6, 182, 212, 0.3)",
        "glow-teal": "0 0 20px rgba(20, 184, 166, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
