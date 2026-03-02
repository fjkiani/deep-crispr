import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                inter: ["var(--font-inter)", "sans-serif"],
                mono: ["var(--font-roboto-mono)", "monospace"],
                nacelle: ["var(--font-nacelle)", "sans-serif"],
            },
            fontSize: {
                xs: ["0.8125rem", { lineHeight: "1.5384" }],
                sm: ["0.875rem", { lineHeight: "1.5715" }],
                base: ["0.9375rem", { lineHeight: "1.5333", letterSpacing: "-0.0125em" }],
                lg: ["1.125rem", { lineHeight: "1.5", letterSpacing: "-0.0125em" }],
                xl: ["1.25rem", { lineHeight: "1.5", letterSpacing: "-0.0125em" }],
                "2xl": ["1.5rem", { lineHeight: "1.415", letterSpacing: "-0.0268em" }],
                "3xl": ["1.75rem", { lineHeight: "1.3571", letterSpacing: "-0.0268em" }],
                "4xl": ["2.5rem", { lineHeight: "1.1", letterSpacing: "-0.0268em" }],
                "5xl": ["3.5rem", { lineHeight: "1", letterSpacing: "-0.0268em" }],
                "6xl": ["4rem", { lineHeight: "1", letterSpacing: "-0.0268em" }],
                "7xl": ["4.5rem", { lineHeight: "1", letterSpacing: "-0.0268em" }],
            },
            animation: {
                endless: "endless 20s linear infinite",
                float: "float 6s ease-in-out infinite",
                typing: "typing 2s steps(20, end), blink .75s step-end infinite",
            },
            keyframes: {
                endless: {
                    "0%": { transform: "translateY(0)" },
                    "100%": { transform: "translateY(-245px)" },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                typing: {
                    from: { width: "0" },
                    to: { width: "100%" },
                },
                blink: {
                    "50%": { borderColor: "transparent" },
                }
            },
        },
    },
    plugins: [
        require("@tailwindcss/forms"),
        require('@tailwindcss/typography'),
    ],
};
export default config;
