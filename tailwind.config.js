/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface-variant": "#e8e1e0",
        "error-container": "#ffdad6",
        "tertiary-fixed": "#ffd9df",
        "on-error-container": "#93000a",
        "on-tertiary-fixed-variant": "#8f003f",
        "primary-fixed-dim": "#c8c6c5",
        "secondary": "#665c5d",
        "secondary-container": "#eedfe0",
        "surface-tint": "#5f5e5e",
        "surface-container-high": "#ede7e6",
        "secondary-fixed": "#eedfe0",
        "outline": "#747878",
        "on-secondary-fixed": "#211a1b",
        "surface": "#fff8f7",
        "on-tertiary-container": "#ec4079", // rose pink vibrant
        "on-surface-variant": "#444748",
        "surface-container-highest": "#e8e1e0",
        "inverse-on-surface": "#f6efee",
        "outline-variant": "#c4c7c7",
        "on-secondary-container": "#6c6263",
        "background": "#fff8f7", // warm cream background
        "surface-bright": "#fff8f7",
        "surface-dim": "#dfd9d8",
        "tertiary-container": "#3f0018",
        "on-primary-container": "#858383",
        "tertiary": "#000000",
        "primary-fixed": "#e5e2e1",
        "glass-surface": "rgba(255, 255, 255, 0.6)",
        "on-primary-fixed-variant": "#474746",
        "on-error": "#ffffff",
        "inverse-surface": "#33302f",
        "tertiary-fixed-dim": "#ffb1c1",
        "on-primary-fixed": "#1c1b1b",
        "surface-container-lowest": "#ffffff",
        "primary-container": "#1c1b1b",
        "error": "#ba1a1a",
        "body-text": "#4A4A4A",
        "on-tertiary": "#ffffff",
        "on-secondary": "#ffffff",
        "on-surface": "#1d1b1b",
        "secondary-fixed-dim": "#d1c3c4",
        "luxury-gold": "#D4AF37",
        "accent-pink": "#FF4F87", // vibrant accent pink
        "surface-container": "#f3eceb",
        "primary": "#1C1C1C", // Deep Charcoal
        "on-background": "#1d1b1b",
        "on-secondary-fixed-variant": "#4e4446",
        "inverse-primary": "#c8c6c5",
        "on-primary": "#ffffff",
        "on-tertiary-fixed": "#3f0018",
        "surface-container-low": "#f9f2f1"
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      spacing: {
        "stack-sm": "8px",
        "stack-xl": "64px",
        "margin-mobile": "20px",
        "container-max": "1280px",
        "stack-lg": "32px",
        "gutter": "24px",
        "margin-desktop": "64px",
        "stack-md": "16px"
      },
      fontFamily: {
        "playfair": ["Playfair Display", "serif"],
        "montserrat": ["Montserrat", "sans-serif"],
        "inter": ["Inter", "sans-serif"],
      }
    },
  },
  plugins: [],
}
