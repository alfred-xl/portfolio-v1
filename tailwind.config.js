import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        "./resources/views/**/*.blade.php",
        "./resources/js/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ["Syne", ...defaultTheme.fontFamily.sans],
                body: ["DM Sans", ...defaultTheme.fontFamily.sans],
                mono: ["JetBrains Mono", ...defaultTheme.fontFamily.mono],
                sans: ["DM Sans", ...defaultTheme.fontFamily.sans],
                site: ["Inter", ...defaultTheme.fontFamily.sans],
            },
            // Homepage palette. Values are CSS variables in resources/css/app.css
            // so light/dark switch with prefers-color-scheme.
            colors: {
                site: {
                    bg: "var(--site-bg)",
                    fg: "var(--site-fg)",
                    muted: "var(--site-muted)",
                    line: "var(--site-line)",
                    accent: "var(--site-accent)",
                    dot: "var(--site-dot)",
                },
            },
        },
    },
    plugins: [forms],
};
