"use client";

import "swiper/css";
import "swiper/css/navigation";
import { ReservationStepsHeader } from "@/features/reservation/common/components/ReservationStepsHeader";
import { usePathname } from "next/navigation";
import { RoomsSlider } from "../../common/components/RoomsSlider";

export const ReservationContentRoomSelection = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();

    const hideHeaderRoutes = ["result", "thanks"];
    const headerHidden = hideHeaderRoutes.some((segment) => {
        return pathname.includes(segment);
    });

    return (
        <>
            {!headerHidden && (
                <>
                    <ReservationStepsHeader />
                    {pathname.includes("availability") ? <RoomsSlider isWeb={true} /> : <></>}
                </>
            )}
            {children}
        </>
    );
};
