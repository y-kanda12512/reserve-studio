"use client";

import { ReservationProvider } from "@/features/reservation/common/contexts/ReservationContext";
import { StoreProvider } from "@/features/reservation/common/contexts/StoreContext";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!);

export default function ReservationProviderLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <StoreProvider>
                <ReservationProvider>
                    <Elements stripe={stripePromise}>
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
