import type { Metadata } from "next";

type TemplateString = {
    default: string;
    template: string;
};

type MetaProps = {
    title: string | TemplateString;
    description: string;
    url: string;
};

export const Meta = ({ title, description, url }: MetaProps): Metadata => {
    const isProduction = process.env.NODE_ENV === "production";

    return {
        metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"),
        title,
        description,
        keywords: ["ReserveStudio", "スタジオ予約", "レンタル", "バンド練習", "機材レンタル", "Web予約"],
        applicationName: "ReserveStudio",
        openGraph: {
            type: "website",
            title,
            description,
            siteName: "ReserveStudio",
            url,
            locale: "ja_JP",
            images: [
                {
                    url: "/ogp/ogp.png",
                    width: 1200,
                    height: 630,
                    alt: "ReserveStudio",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: "/ogp/ogp.png",
        },
        robots: isProduction ? "index,follow" : "noindex,nofollow",
    };
};
