import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#0A0A0A",
        white: "#FFFFFF",
        gray: {
          50: "#F7F7F6",
          100: "#EFEFED",
          300: "#C9C9C4",
          500: "#888883",
          700: "#4A4A46",
        },
        green: {
          DEFAULT: "#1D9E75",
          dark: "#0F6E56",
          bg: "#E8F5F0",
        },
        red: "#E24B4A",
        amber: "#BA7517",
      },
      fontFamily: {
        display: ["var(--font-instrument-serif)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        hero: ["56px", { lineHeight: "1.05", letterSpacing: "-1.5px" }],
        section: ["32px", { lineHeight: "1.2", letterSpacing: "-0.5px" }],
        card: ["20px", { lineHeight: "1.3" }],
        body: ["16px", { lineHeight: "1.75" }],
        secondary: ["13px", { lineHeight: "1.5" }],
        label: [
          "11px",
          { lineHeight: "1.4", letterSpacing: "1.5px", fontWeight: "500" },
        ],
      },
      maxWidth: {
        container: "1100px",
      },
      spacing: {
        section: "120px",
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "10px",
        xl: "12px",
        modal: "14px",
      },
      boxShadow: {
        dashboard: "0 1px 3px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
