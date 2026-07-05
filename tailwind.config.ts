import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",
        inkraised: "#121B2E",
        paper: "#F7F8FA",
        signal: "#2F6FED",
        signalsoft: "#5C8CFF",
        amber: "#E8A23D",
        danger: "#E2483D",
        slate: "#7C8AA5",
        line: "#22304A",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      backgroundImage: {
        scan: "radial-gradient(circle at 50% 0%, rgba(47,111,237,0.18), transparent 60%)",
      },
      keyframes: {
        sweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pulse2: {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        sweep: "sweep 4s linear infinite",
        pulse2: "pulse2 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
