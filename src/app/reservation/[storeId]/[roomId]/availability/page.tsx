"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";
import { ReservationDetails } from "@/features/reservation/selectedRoom/availability/components/ReservationDetails";
import { ReservationCalendar } from "@/features/reservation/common/availability/components/ReservationCalendar";
import { reservationFirstBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { useRoom } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/common/availability/components/AvailabilityReservationSubmitArea";

export default function ReservationsAvailabilityPage() {
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();
    const [selectedDate, setSelectedDate] = useState<string>("");
    const { defaultData, setReservationData } = useReservation();
    const router = useRouter();

    // 予約の可否判定
    const [isReservable, setIsReservable] = useState<boolean>(false);

    localStorage.removeItem("currentReservationUrl");

    const handleSubmit = () => {
        router.push(`/reservation/${currentStore?.id}/${currentRoom?.id}/options`);
    };

    useEffect(() => {
        const didRedirectByDate = reservationFirstBrowserBack(2, `/reservation/${currentStore?.id}/${currentRoom?.id}/options`, defaultData, setReservationData, router);
        if (didRedirectByDate) return;

        setReservationSession();
        setReservationData(defaultData);
    }, []);

    return (
        <>
            <ReservationCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate}></ReservationCalendar>
            <ReservationDetails selectedDate={selectedDate} isReservable={isReservable} setIsReservable={setIsReservable}></ReservationDetails>
            <AvailabilityReservationSubmitArea isReservable={isReservable} handleSubmit={handleSubmit} />
        </>
    );
}
