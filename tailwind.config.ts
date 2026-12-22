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
                    violet: "#1672fb",
                    cyan: "#0f9d58",
                },
                ink: {
                    DEFAULT: "#0b0d12",
                    card: "#171b24",
                    line: "rgba(255,255,255,0.08)",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
                display: ["var(--font-grotesk)", "Space Grotesk", "Inter", "sans-serif"],
                serif: ["var(--font-serif)", "Georgia", "serif"],
            },
            backgroundImage: {
                "accent-gradient": "linear-gradient(135deg, #1672fb, #4f9cff)",
                "text-gradient": "linear-gradient(100deg, var(--foreground) 0%, #1672fb 60%, #4f9cff 100%)",
            },
            boxShadow: {
                glow: "0 0 40px -10px rgba(124, 92, 255, 0.45)",
            },
        },
    },
    plugins: [],
};
export default config;
