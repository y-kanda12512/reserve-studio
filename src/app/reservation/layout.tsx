"use client";

import Script from "next/script";

export default function ReservationLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Script src="/js/reservationSubmitArea.js" strategy="afterInteractive"></Script>
            <div className="pb-[60px] lg:pb-[100px]">{children}</div>
        </>
    );
}
