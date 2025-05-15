"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { ReservationDetails } from "@/features/reservation/selectedRoom/availability/components/ReservationDetails";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/selectedRoom/availability/components/AvailabilityReservationSubmitArea";
import { ReservaitonCalendar } from "@/features/reservation/commons/availability/components/ReservationCalendar";
import { reservationFirstBrowserBack } from "@/features/reservation/commons/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/commons/utils/reservationStepSessionUtils";
import { useRoom } from "@/features/reservation/selectedRoom/contexts/RoomContext";

export default function ReservationsAvailabilityPage() {
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();
    const [selectedDate, setSelectedDate] = useState<string>("");
    const { defaultData, setReservationData } = useReservation();
    const router = useRouter();

    useEffect(() => {
        const didRedirectByDate = reservationFirstBrowserBack(2, `/reservation/${currentStore?.id}/${currentRoom?.id}/options`, defaultData, setReservationData, router);
        if (didRedirectByDate) return;

        setReservationSession();
    }, []);

    return (
        <>
            <ReservaitonCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate}></ReservaitonCalendar>
            <ReservationDetails selectedDate={selectedDate}></ReservationDetails>
            <AvailabilityReservationSubmitArea />
        </>
    );
}
