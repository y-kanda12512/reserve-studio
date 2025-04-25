"use client";

import { ReservaitonCalendar } from "@/features/reservation/commons/availability/components/ReservationCalendar";
import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/studioSelection/availability/components/AvailabilityReservationSubmitArea";
import { ReservationDetails } from "@/features/reservation/studioSelection/availability/components/ReservationDetails";
import { useStudio } from "@/features/reservation/studioSelection/contexts/StudioContext";
import { getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ReservationsAvailabilityPage() {
    const { currentStudio } = useStudio();
    const router = useRouter();
    const [selectedDate, setSelectedDate] = useState<string>("");
    const [reservationStartTime, setReservationStartTime] = useState<string>("--");
    const [reservationEndTime, setReservationEndTime] = useState<string>("--");
    const [numberOfPeoPle, setNumberOfPeoPle] = useState<number>(1);
    const [totalAmount, setTotalAmount] = useState<number>(0);
    const { defaultData, setReservationData } = useReservation();
    const sessionData = getSessionInfo();

    console.log("sessionDataの中身availability時点", sessionData);

    useEffect(() => {
        if (!sessionData) return;
        if (sessionData.orderIndex === 2) {
            const answer = confirm("入力データが失われますがよろしいですか？");
            if (answer) {
                localStorage.removeItem("reservationData");
                setReservationData(defaultData);
            } else {
                router.push(`/reservation/${currentStudio?.id}/studioSelection/options`);
                return;
            }
        }
    }, []);

    useEffect(() => {
        const sessionData = {
            lastVisitedPage: "availability",
            timestamp: Date.now(),
            orderIndex: 1,
        };

        setSessionInfo(sessionData, 60 * 30);
    }, []);

    return (
        <>
            <ReservaitonCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate}></ReservaitonCalendar>
            <ReservationDetails selectedDate={selectedDate} reservationStartTime={reservationStartTime} setReservationStartTime={setReservationStartTime} setReservationEndTime={setReservationEndTime} numberOfPeoPle={numberOfPeoPle} setNumberOfPeoPle={setNumberOfPeoPle} totalAmount={totalAmount} setTotalAmount={setTotalAmount}></ReservationDetails>
            <AvailabilityReservationSubmitArea selectedDate={selectedDate} reservationStartTime={reservationStartTime} reservationEndTime={reservationEndTime} numberOfPeoPle={numberOfPeoPle} totalAmount={totalAmount} />
        </>
    );
}
