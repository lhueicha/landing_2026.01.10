/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0a0e14",
                foreground: "#f8f9fa",
                engineering: {
                    blue: "#004a99",
                    yellow: "#ffc107",
                    dark: "#0a0e14",
                    slate: "#1e293b",
                }
            },
            fontFamily: {
                heading: ["var(--font-heading)"],
                body: ["var(--font-body)"],
            },
        },
    },
    plugins: [],
}
