"use client";

import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { useStoreContext } from "@/features/reservation/common/contexts/StoreContext";
import { ReservationStepsHeader } from "@/features/reservation/common/components/ReservationStepsHeader";
import { usePathname } from "next/navigation";
import { useRoomContext } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { ReservationDetailHeader } from "../../common/components/ReservationDetailHeader";

export const ReservationContentSelectedRoom = ({ children }: { children: React.ReactNode }) => {
    const { currentStore } = useStoreContext();
    const { currentRoom } = useRoomContext();
    const { reservationData } = useReservationContext();
    const pathname = usePathname();
    const hideHeaderRoutes = ["result", "thanks"];
    const headerHidden = hideHeaderRoutes.some((segment) => {
        return pathname.includes(segment);
    });

    return (
        <>
            <ReservationStepsHeader />
            {!headerHidden && <ReservationDetailHeader headerHidden={headerHidden} currentStore={currentStore} currentRoom={currentRoom} reservationData={reservationData} />}
            {children}
        </>
    );
};
