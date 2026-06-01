/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Geist", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ["Geist Mono", "SFMono-Regular", "Consolas", "monospace"],
      },
      colors: {
        deep: "#0a0a0f",
        surface: "#131318",
        "surface-low": "#1b1b20",
        "surface-mid": "#1f1f25",
        "surface-high": "#2a292f",
        ink: "#e4e1e9",
        muted: "#c2c6d6",
        blue: "#3b82f6",
        cyan: "#06b6d4",
        terminal: "#1a1b26",
        gold: "#f59e0b",
      },
      boxShadow: {
        glow: "0 0 28px rgba(6, 182, 212, 0.16)",
        "blue-glow": "0 0 32px rgba(59, 130, 246, 0.18)",
      },
      backgroundImage: {
        "neural-radial":
          "radial-gradient(circle at 50% 12%, rgba(6, 182, 212, 0.16), transparent 36%), radial-gradient(circle at 18% 18%, rgba(59, 130, 246, 0.16), transparent 28%), radial-gradient(circle at 80% 28%, rgba(245, 158, 11, 0.08), transparent 24%)",
      },
    },
  },
  plugins: [],
};
