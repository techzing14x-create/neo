/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#3b82f6",
          "blue-dark": "#1d4ed8",
          "blue-light": "#60a5fa",
          purple: "#8b5cf6",
          "purple-dark": "#6d28d9",
          "purple-light": "#a78bfa",
        },
        surface: {
          DEFAULT: "#0b0b0b",
          1: "#111111",
          2: "#161616",
          3: "#1c1c1c",
          4: "#222222",
          border: "#2a2a2a",
          "border-light": "#333333",
        },
        text: {
          primary: "#f5f5f5",
          secondary: "#a1a1aa",
          muted: "#71717a",
          disabled: "#3f3f46",
        },
        status: {
          success: "#22c55e",
          warning: "#f59e0b",
          error: "#ef4444",
          info: "#3b82f6",
        },
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
        display: ["'Inter'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "'Fira Code'", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
      },
      borderRadius: {
        "4xl": "1.5rem",
        "5xl": "2rem",
      },
      boxShadow: {
        "blue-glow": "0 0 20px rgba(59,130,246,0.25), 0 0 60px rgba(59,130,246,0.1)",
        "blue-glow-sm": "0 0 10px rgba(59,130,246,0.2)",
        "purple-glow": "0 0 20px rgba(139,92,246,0.25), 0 0 60px rgba(139,92,246,0.1)",
        "glass": "0 0 0 1px rgba(255,255,255,0.06), 0 4px 24px rgba(0,0,0,0.4)",
        "glass-hover": "0 0 0 1px rgba(59,130,246,0.3), 0 4px 32px rgba(59,130,246,0.12)",
        "card": "0 1px 3px rgba(0,0,0,0.4), 0 8px 32px rgba(0,0,0,0.3)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.5), 0 16px 48px rgba(0,0,0,0.4)",
        "modal": "0 0 0 1px rgba(255,255,255,0.08), 0 24px 80px rgba(0,0,0,0.7)",
        "btn-primary": "0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(59,130,246,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
        "inner-top": "inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #3b82f6, #8b5cf6)",
        "gradient-brand-subtle": "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))",
        "gradient-radial-blue": "radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.12) 0%, transparent 70%)",
        "gradient-radial-purple": "radial-gradient(ellipse at 80% 50%, rgba(139,92,246,0.10) 0%, transparent 60%)",
        "hero-grid": "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.02'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "slide-down": {
          from: { opacity: "0", transform: "translateY(-8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "glow-pulse": {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% center" },
          to: { backgroundPosition: "200% center" },
        },
        spin: {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 0.4s ease both",
        "scale-in": "scale-in 0.35s cubic-bezier(0.16,1,0.3,1) both",
        "slide-down": "slide-down 0.3s ease both",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
        spin: "spin 1s linear infinite",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.16,1,0.3,1)",
      },
    },
  },
  plugins: [],
};
