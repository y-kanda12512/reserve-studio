"use client";

import { ReservationProvider } from "@/features/reservation/contexts/ReservationContext";
import { StoreProvider } from "@/features/reservation/contexts/StoreContext";
import Script from "next/script";

export default function ReservationProviderLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Script src="/js/reservationSubmitArea.js" strategy="afterInteractive" />
            <StoreProvider>
                <ReservationProvider>{children}</ReservationProvider>
            </StoreProvider>
        </>
    );
}
