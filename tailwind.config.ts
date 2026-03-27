import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // ── Colors ────────────────────────────────────────
      colors: {
        neu: {
          bg: "#E0E5EC",
          fg: "#3D4852",
          muted: "#6B7280",
          accent: "#6C63FF",
          "accent-light": "#8B84FF",
          "accent-secondary": "#38B2AC",
        },
      },

      // ── Typography ───────────────────────────────────
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        body: ['"DM Sans"', "sans-serif"],
      },

      // ── Border Radius ────────────────────────────────
      borderRadius: {
        container: "32px", // cards, panels
        base: "16px", // buttons, mid-level elements
        inner: "12px", // inner wells, tags
        // 'full' is already built-in (9999px)
      },

      // ── Neumorphic Box Shadows ───────────────────────
      boxShadow: {
        // Extruded states
        "neu-ext":
          "9px 9px 16px rgba(163,177,198,0.6), -9px -9px 16px rgba(255,255,255,0.5)",
        "neu-ext-hover":
          "12px 12px 20px rgba(163,177,198,0.7), -12px -12px 20px rgba(255,255,255,0.6)",
        "neu-ext-sm":
          "5px 5px 10px rgba(163,177,198,0.6), -5px -5px 10px rgba(255,255,255,0.5)",

        // Inset states
        "neu-inset":
          "inset 6px 6px 10px rgba(163,177,198,0.6), inset -6px -6px 10px rgba(255,255,255,0.5)",
        "neu-inset-deep":
          "inset 10px 10px 20px rgba(163,177,198,0.7), inset -10px -10px 20px rgba(255,255,255,0.6)",

        // Inset for accent-colored surfaces (e.g. filled buttons)
        "neu-inset-accent":
          "inset 6px 6px 12px rgba(67,56,202,0.45), inset -6px -6px 12px rgba(255,255,255,0.15)",
      },

      // ── Transitions ──────────────────────────────────
      transitionTimingFunction: {
        neu: "cubic-bezier(0.25, 0.46, 0.45, 0.94)", // ease-out-ish
      },
      transitionDuration: {
        neu: "300ms",
      },

      // ── Keyframes & Animations ───────────────────────
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
        "slide-in": "slide-in 0.4s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
