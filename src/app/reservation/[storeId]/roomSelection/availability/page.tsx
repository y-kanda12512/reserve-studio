"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ReservationCalendar } from "@/features/reservation/common/availability/components/ReservationCalendar";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { reservationFirstBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/common/availability/components/AvailabilityReservationSubmitArea";
import { ReservationDetails } from "@/features/reservation/roomSelection/availability/components/ReservationDetails";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";

export default function ReservationsAvailabilityPage() {
    const { currentStore } = useStore();
    const [selectedDate, setSelectedDate] = useState<string>("");
    const { defaultData, reservationData, setReservationData } = useReservation();
    const router = useRouter();

    // 予約の可否判定
    const [isReservable, setIsReservable] = useState<boolean>(false);

    localStorage.removeItem("currentReservationUrl");

    const handleSubmit = () => {
        router.push(`/reservation/${currentStore?.id}/roomSelection/options`);
    };

    useEffect(() => {
        const didRedirectByDate = reservationFirstBrowserBack(2, `/reservation/${currentStore?.id}/roomSelection/options`, defaultData, setReservationData, router);
        if (didRedirectByDate) return;

        setReservationSession();
        setReservationData(defaultData);
    }, []);

    useEffect(() => {
        console.log("reservationDataの中身を確認", reservationData);
    }, [reservationData]);

    return (
        <>
            <ReservationCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate}></ReservationCalendar>
            <ReservationDetails selectedDate={selectedDate} isReservable={isReservable} setIsReservable={setIsReservable}></ReservationDetails>
            <AvailabilityReservationSubmitArea isReservable={isReservable} handleSubmit={handleSubmit} />
        </>
    );
}
