import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-rajdhani)", "sans-serif"],
                display: ["var(--font-teko)", "sans-serif"],
            },
            colors: {
                asphalt: {
                    DEFAULT: '#101010',
                    light: '#1a1a1a',
                    dark: '#050505',
                },
                rust: {
                    DEFAULT: '#c2410c',
                    dim: '#9a3412',
                    glow: '#fb923c',
                },
                neon: {
                    blue: '#06b6d4',
                    green: '#22c55e',
                    red: '#ef4444',
                },
                dust: '#a8a29e',
            },
            animation: {
                flicker: 'flicker 2s infinite',
                rattle: 'rattle 0.3s ease-in-out infinite',
            },
            keyframes: {
                flicker: {
                    '0%, 19.999%, 22%, 62.999%, 64%, 64.999%, 70%, 100%': { opacity: '1' },
                    '20%, 21.999%, 63%, 63.999%, 65%, 69.999%': { opacity: '0.4' },
                },
                rattle: {
                    '0%, 100%': { transform: 'translate(0, 0)' },
                    '25%': { transform: 'translate(1px, 1px)' },
                    '50%': { transform: 'translate(-1px, -1px)' },
                    '75%': { transform: 'translate(-1px, 1px)' },
                },
            },
        },
    },
    plugins: [],
};
export default config;
