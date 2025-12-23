"use client";

import "swiper/css";
import "swiper/css/navigation";
import { ReservationStepsHeader } from "@/features/reservation/common/components/ReservationStepsHeader";
import { usePathname } from "next/navigation";
import { RoomsSlider } from "../../common/components/RoomsSlider";
import { useStoreContext } from "../../common/contexts/StoreContext";
import { useRoomContext } from "../contexts/RoomContext";
import { useReservationContext } from "../../common/contexts/ReservationContext";
import { ReservationDetailHeader } from "../../common/components/ReservationDetailHeader";

export const ReservationContentRoomSelection = ({ children }: { children: React.ReactNode }) => {
    const pathname = usePathname();
    const { currentStore } = useStoreContext();
    const { currentRoom, viewMode } = useRoomContext();
    const { reservationData } = useReservationContext();

    const hideHeaderRoutes = ["result", "thanks"];
    const headerHidden = hideHeaderRoutes.some((segment) => {
        return pathname.includes(segment);
    });

    return (
        <>
            <ReservationStepsHeader />

            {viewMode === "month" && (
                <>
                    {pathname.includes("availability") && <RoomsSlider isWeb={true} />}
                    {!headerHidden && <ReservationDetailHeader headerHidden={headerHidden} currentStore={currentStore} currentRoom={currentRoom} reservationData={reservationData} />}
                </>
            )}

            {children}
        </>
    );
};
