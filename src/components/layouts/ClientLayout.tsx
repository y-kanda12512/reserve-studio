'use client';

import { Header } from "@/components/layouts/Header";
import { Footer } from "@/components/layouts/Footer";
import { AuthProvider } from "@/contexts/AuthProvider";
import NextTopLoader from 'nextjs-toploader';
import { Notification } from "@/components/elements/toast/ToastProvider";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AuthProvider>
            <NextTopLoader
                color="#3C5ADA"
                initialPosition={0.08}
                crawlSpeed={200}
                height={3}
                crawl={true}
                showSpinner={false}
                easing="ease"
                speed={200}
                shadow="0 0 10px #1E90FF,0 0 5px #1E90FF"
            />
            <Header />
            <main className="min-h-screen">
                <div className="py-[74px] lg:py-[80px]">
                    <Notification />
                    <div className="mx-auto px-[14px] md:px-[14px] lg:px-[20px] max-w-[calc(402px+28px)] md:max-w-[calc(640px+28px)] lg:max-w-[calc(1200px+40px)]">
                        {children}
                    </div>
                </div>
            </main>
            <Footer />
        </AuthProvider>
    );
};
