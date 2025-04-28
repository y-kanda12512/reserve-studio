"use client";

import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { ReservationDetails } from "@/features/reservation/selectedStudio/availability/components/ReservationDetails";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/selectedStudio/availability/components/AvailabilityReservationSubmitArea";
import { useStudio } from "@/features/reservation/selectedStudio/contexts/StudioContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ReservaitonCalendar } from "@/features/reservation/commons/availability/components/ReservationCalendar";
import { reservationFirstBrowserBack } from "@/features/reservation/commons/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/commons/utils/reservationStepSessionUtils";

export default function ReservationsAvailabilityPage() {
    const { currentStore } = useStore();
    const { currentStudio } = useStudio();
    const [selectedDate, setSelectedDate] = useState<string>("");
    const [reservationStartTime, setReservationStartTime] = useState<string>("--");
    const [reservationEndTime, setReservationEndTime] = useState<string>("--");
    const [numberOfPeoPle, setNumberOfPeoPle] = useState<number>(1);
    const [totalAmount, setTotalAmount] = useState<number>(0);
    const { defaultData, setReservationData } = useReservation();
    const router = useRouter();

    useEffect(() => {
        const didRedirectByDate = reservationFirstBrowserBack(2, `/reservation/${currentStore?.id}/${currentStudio?.id}/options`, defaultData, setReservationData, router);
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
