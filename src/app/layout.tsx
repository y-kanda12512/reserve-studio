import "@/styles/globals.css";
import ClientLayout from "@/components/layouts/ClientLayout";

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
