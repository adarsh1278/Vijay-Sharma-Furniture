import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1A1714",
        bark: "#3D342B",
        sand: "#F7F3EC",
        paper: "#FFFFFF",
        line: "#E4DCCF",
        brass: "#A8762E",
        clay: "#8C5A33",
        slate: "#5B5650",
        mist: "#F2EEE7",
        ok: "#2E7D52",
        warn: "#B4541E",
        danger: "#A23B36"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"]
      },
      letterSpacing: {
        wider: "0.08em",
        widest: "0.18em"
      },
      maxWidth: {
        shell: "1240px",
        admin: "1100px"
      }
    }
  },
  plugins: []
};

export default config;
