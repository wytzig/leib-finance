import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hud: {
          bg: "#0a0e17",
          panel: "#111827",
          border: "#1e2d45",
          accent: "#00d4ff",
          green: "#00ff88",
          amber: "#ffb800",
          muted: "#4a5568",
        },
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
