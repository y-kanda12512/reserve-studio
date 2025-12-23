import type { Config } from "tailwindcss";

export default {
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
    theme: {
        screens: {
            mini: { max: "374px" },
            sm: { min: "480px" },
            md: { min: "768px" },
            lg: { min: "1024px" },
            xl: { min: "1200px" },
        },
        extend: {
            colors: {
                black: "#000000",
                white: "#FFFFFF",
                lightGray1: "#8C8EA6",
                lightGray2: "#D9D9D9",
                lightGray3: "#F5F5F5",
                lightGray4: "#E5E5E5",
                lightGray5: "#C2C2C2",
                lightGray6: "#EEEEEE",
                darkGray1: "#313541",
                darkGray2: "#343648",
                darkGray3: "#ABABAB",
                darkGray4: "#939393",
                darkGray5: "#cbcbcb",
                darkGray6: "#e6e9ee",
                darkGray7: "#6A6B73",
                darkGray8: "#e9e9e9",
                darkGray9: "#DADADA",
                textBase: "#1D1D1D",
                textImportant: "#FF0000",
                textAttention: "#F26660",
                confirmButton: "#DA3C46",
                notification: "#FF4433",
                attention: "#F6EBDE",
                checked: "#D5E9FA",
                accent: "#3C5ADA",
                inactiveCalendarTab: "#A0AEC0",
            },
            fontFamily: {
                sans: ["Hiragino Kaku Gothic Pro", "Meiryo", "sans-serif"],
            },
        },
    },
    plugins: [],
} satisfies Config;
