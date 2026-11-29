module.exports = {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "app/**/*.{ts,tsx}",
    "components/**/*.{ts,tsx}",
  ],
  corePlugins: { preflight: true },
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        burgundy: {
          DEFAULT: "#991B2B",
          50: "#FFF0EF",
          100: "#FCE4E2",
          200: "#F5C5C1",
          300: "#E89790",
          400: "#D92332",
          500: "#991B2B",
          600: "#82151F",
          700: "#6B111A",
        },
        coral: {
          DEFAULT: "#F16B64",
          light: "#FFD9D6",
          dark: "#D94840",
        },
        cream: "#FFF9F5",
        palepink: "#FFF0EF",
        charcoal: "#262326",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Manrope", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "cc-fade-in": {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "none" },
        },
        "cc-fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "none" },
        },
        "cc-fade-scale": {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "cc-pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.3)", opacity: "0" },
          "100%": { transform: "scale(1.3)", opacity: "0" },
        },
        "cc-compress": {
          "0%, 100%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(0.7)" },
        },
        "cc-slide-in": {
          from: { opacity: "0", transform: "translateX(16px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "cc-fade-in": "cc-fade-in 0.5s ease forwards",
        "cc-fade-up": "cc-fade-up 0.6s ease forwards",
        "cc-fade-scale": "cc-fade-scale 0.5s ease forwards",
        "cc-pulse-ring": "cc-pulse-ring 2s cubic-bezier(0.215, 0.61, 0.355, 1) infinite",
        "cc-compress": "cc-compress 1s ease-in-out infinite",
        "cc-slide-in": "cc-slide-in 0.4s ease forwards",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1280px" } },
  },
  plugins: [require("tailwindcss-animate")],
  darkMode: ["class"],
};
