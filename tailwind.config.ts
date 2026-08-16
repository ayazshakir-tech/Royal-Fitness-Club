import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050505",
          secondary: "#0D0D0D",
          card: "#151515",
        },
        gold: {
          DEFAULT: "#F5B400",
          light: "#FFC928",
        },
        ink: {
          DEFAULT: "#FFFFFF",
          muted: "#A3A3A3",
        },
      },
      fontFamily: {
        display: ["'Bebas Neue'", "'Oswald'", "sans-serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
      },
      height: {
        svh: "100svh",
      },
      minHeight: {
        "hero-desktop": "90vh",
        "hero-mobile": "85svh",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-slow": {
          "0%": { transform: "scale(1.04)" },
          "100%": { transform: "scale(1)" },
        },
        "scroll-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(200%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16,1,0.3,1) both",
        fade: "fade 0.8s ease both",
        "scale-slow": "scale-slow 3.5s cubic-bezier(0.16,1,0.3,1) both",
        "scroll-line": "scroll-line 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
