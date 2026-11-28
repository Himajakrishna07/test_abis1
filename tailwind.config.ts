import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  // No darkMode — light only
  theme: {
    extend: {
      colors: {
        // Semantic tokens backed by CSS variables
        bg:          "rgb(var(--bg) / <alpha-value>)",
        "bg-alt":    "rgb(var(--bg-alt) / <alpha-value>)",
        surface:     "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        "border-col":"rgb(var(--border) / <alpha-value>)",
        fg:          "rgb(var(--fg) / <alpha-value>)",
        "fg-muted":  "rgb(var(--fg-muted) / <alpha-value>)",
        "fg-subtle": "rgb(var(--fg-subtle) / <alpha-value>)",
        "fg-bright": "rgb(var(--fg-bright) / <alpha-value>)",
        "on-accent": "rgb(var(--on-accent) / <alpha-value>)",
        "accent-fg": "rgb(var(--accent-fg) / <alpha-value>)",
        danger:      "rgb(var(--danger) / <alpha-value>)",
        // ABIS brand blues — white & blue palette only
        abis: {
          white:   "#FFFFFF",
          offwhite:"#F5F8FD",
          pale:    "#E8F0FB",
          light:   "#CFE0F7",
          mid:     "#2F6FD6",
          blue:    { DEFAULT: "#1456C8", hover: "#0B3D91" },
          deep:    "#0B3D91",
          navy:    "#082A66",
        },
      },
      fontFamily: {
        sans:    ["var(--font-sans)", "Inter", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        display: ["var(--font-display)", "Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        card: "14px",
      },
      boxShadow: {
        card:    "0 2px 16px 0 rgba(20,86,200,0.07)",
        "card-hover": "0 8px 32px -4px rgba(20,86,200,0.18)",
        btn:     "0 4px 16px rgba(20,86,200,0.25)",
        "btn-hover": "0 6px 24px rgba(20,86,200,0.38)",
      },
      animation: {
        "fade-in":       "fadeIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
        "slide-down":    "slideDown 0.3s cubic-bezier(0.16,1,0.3,1) forwards",
        marquee:         "marquee 40s linear infinite",
        "marquee-reverse":"marqueeReverse 40s linear infinite",
      },
      keyframes: {
        fadeIn:   { "0%": { opacity: "0", transform: "translateY(10px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        slideDown:{ "0%": { opacity: "0", transform: "translateY(-6px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        marquee:  { "0%": { transform: "translateX(0%)" }, "100%": { transform: "translateX(-50%)" } },
        marqueeReverse: { "0%": { transform: "translateX(-50%)" }, "100%": { transform: "translateX(0%)" } },
      },
    },
  },
  plugins: [],
};
export default config;
