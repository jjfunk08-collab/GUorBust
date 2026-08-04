import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bluebook palette
        bb: {
          blue: "#324DC7",       // primary action blue
          bluehover: "#2A41A8",
          navy: "#1B2733",        // bottom testing bar
          navylight: "#26333F",
          ink: "#1A1A1A",         // primary text
          slate: "#5B6670",       // secondary text
          line: "#D7DBE0",        // borders
          panel: "#F5F6F8",       // side panel bg
          flag: "#C8102E",        // mark-for-review red
          correct: "#0F8A3C",
          wrong: "#C8102E",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      boxShadow: {
        pop: "0 8px 30px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
