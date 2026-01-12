/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./App.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}"
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#2563eb',
                    foreground: '#ffffff',
                },
                secondary: {
                    DEFAULT: '#f1f5f9',
                    foreground: '#0f172a',
                },
                muted: {
                    DEFAULT: '#f1f5f9',
                    foreground: '#64748b',
                },
                destructive: {
                    DEFAULT: '#ef4444',
                    foreground: '#ffffff',
                },
                background: '#ffffff',
                foreground: '#0f172a',
                border: '#e2e8f0',
            }
        },
    },
    plugins: [],
}
