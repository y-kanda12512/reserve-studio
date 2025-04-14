"use client";

import { ReservationProvider } from "@/contexts/ReservationContext";
import { StoreProvider } from "@/contexts/StoreContext";
import { StudioProvider } from "@/contexts/StudioContext";
import Script from "next/script";

export default function ReservationProviderLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Script src="/js/reservationSubmitArea.js" strategy="afterInteractive" />
            <StoreProvider>
                <StudioProvider>
                    <ReservationProvider>{children}</ReservationProvider>
                </StudioProvider>
            </StoreProvider>
        </>
    );
}
