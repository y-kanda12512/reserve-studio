"use client";

import { ReservaitonCalendar } from "@/features/reservation/commons/availability/components/ReservationCalendar";
import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { reservationFirstBrowserBack } from "@/features/reservation/commons/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/commons/utils/reservationStepSessionUtils";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/studioSelection/availability/components/AvailabilityReservationSubmitArea";
import { ReservationDetails } from "@/features/reservation/studioSelection/availability/components/ReservationDetails";
import { useStudio } from "@/features/reservation/studioSelection/contexts/StudioContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ReservationsAvailabilityPage() {
    const { currentStudio } = useStudio();
    const [selectedDate, setSelectedDate] = useState<string>("");
    const [reservationStartTime, setReservationStartTime] = useState<string>("--");
    const [reservationEndTime, setReservationEndTime] = useState<string>("--");
    const [numberOfPeoPle, setNumberOfPeoPle] = useState<number>(1);
    const [totalAmount, setTotalAmount] = useState<number>(0);
    const { defaultData, setReservationData } = useReservation();
    const router = useRouter();

    useEffect(() => {
        const didRedirectByDate = reservationFirstBrowserBack(2, `/reservation/${currentStudio?.id}/studioSelection/options`, defaultData, setReservationData, router);
        if (didRedirectByDate) return;

        setReservationSession();
    }, []);

    return (
        <>
            <ReservaitonCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate}></ReservaitonCalendar>
            <ReservationDetails selectedDate={selectedDate} reservationStartTime={reservationStartTime} setReservationStartTime={setReservationStartTime} setReservationEndTime={setReservationEndTime} numberOfPeoPle={numberOfPeoPle} setNumberOfPeoPle={setNumberOfPeoPle} totalAmount={totalAmount} setTotalAmount={setTotalAmount}></ReservationDetails>
            <AvailabilityReservationSubmitArea selectedDate={selectedDate} reservationStartTime={reservationStartTime} reservationEndTime={reservationEndTime} numberOfPeoPle={numberOfPeoPle} totalAmount={totalAmount} />
        </>
    );
}
