import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                surface: "var(--surface)",
                "surface-2": "var(--surface-2)",
                muted: "var(--muted)",
                line: "var(--line)",
                accent: {
                    violet: "#7c5cff",
                    cyan: "#3ad6d9",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
                display: ["var(--font-grotesk)", "Space Grotesk", "Inter", "sans-serif"],
            },
            backgroundImage: {
                "accent-gradient": "linear-gradient(135deg, #7c5cff, #3ad6d9)",
                "text-gradient": "linear-gradient(100deg, var(--foreground) 0%, #3ad6d9 55%, #7c5cff 100%)",
            },
            boxShadow: {
                glow: "0 0 40px -10px rgba(124, 92, 255, 0.45)",
            },
        },
    },
    plugins: [],
};
export default config;
