import "@/styles/globals.css";
import ClientLayout from "@/components/layouts/ClientLayout";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: {
            default: "BlastOut | 音楽スタジオ専用予約サイト",
            template: "%s | BlastOut",
        },
        description: "音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/",
    });

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body className="min-h-screen flex flex-col font-sans">
                <ClientLayout>{children}</ClientLayout>
            </body>
        </html>
    );
}
