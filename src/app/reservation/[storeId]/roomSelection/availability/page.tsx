"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ReservaitonCalendar } from "@/features/reservation/common/availability/components/ReservationCalendar";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { reservationFirstBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/roomSelection/availability/components/AvailabilityReservationSubmitArea";
import { ReservationDetails } from "@/features/reservation/roomSelection/availability/components/ReservationDetails";
import { useRoom } from "@/features/reservation/roomSelection/contexts/RoomContext";

export default function ReservationsAvailabilityPage() {
    const { currentRoom } = useRoom();
    const [selectedDate, setSelectedDate] = useState<string>("");
    const { defaultData, reservationData, setReservationData } = useReservation();
    const router = useRouter();
    const [firstLoading, setFirstLoading] = useState<boolean>(false);

    useEffect(() => {
        const didRedirectByDate = reservationFirstBrowserBack(2, `/reservation/${currentRoom?.id}/roomSelection/options`, defaultData, setReservationData, router);
        if (didRedirectByDate) return;

        setReservationSession();
        setReservationData(defaultData);
    }, []);

    useEffect(() => {
        console.log("reservationDataの中身を確認", reservationData);
    }, [reservationData]);

    return (
        <>
            <ReservaitonCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate}></ReservaitonCalendar>
            <ReservationDetails selectedDate={selectedDate}></ReservationDetails>
            <AvailabilityReservationSubmitArea />
        </>
    );
}
