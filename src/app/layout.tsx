import { Header } from "@/components/layouts/Header";
import { Footer } from "@/components/layouts/Footer";
import "@/styles/globals.css";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body className="min-h-screen flex flex-col font-sans">
                <Header />
                <main className="min-h-screen">
                    <div className="py-[74px] lg:py-[80px]">
                        <div className="mx-auto px-[14px] md:px-[14px] lg:px-[20px] max-w-[calc(402px+28px)] md:max-w-[calc(640px+28px)] lg:max-w-[calc(1200px+40px)]">{children}</div>
                    </div>
                </main>
                <Footer />
            </body>
        </html>
    );
}
