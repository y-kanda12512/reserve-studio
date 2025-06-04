"use client";

import { ReservationProvider } from "@/features/reservation/common/contexts/ReservationContext";
import { StoreProvider } from "@/features/reservation/common/contexts/StoreContext";
import { stripePromise } from "@/libs/stripeClient";
import { Elements } from "@stripe/react-stripe-js";

export default function ReservationProviderLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <StoreProvider>
                <ReservationProvider>
                    <Elements stripe={stripePromise} options={{ locale: "ja" }}>
                        <div className="pb-[60px] lg:pb-[100px]">
                            <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-6 gap-y-6 lg:mt-10">
                                <div className="w-full">{children}</div>
                            </div>
                        </div>
                    </Elements>
                </ReservationProvider>
            </StoreProvider>
        </>
    );
}
