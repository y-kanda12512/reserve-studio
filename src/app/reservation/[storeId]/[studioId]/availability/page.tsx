"use client";

import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { ReservationDetails } from "@/features/reservation/selectedStudio/availability/components/ReservationDetails";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/selectedStudio/availability/components/AvailabilityReservationSubmitArea";
import { useStudio } from "@/features/reservation/selectedStudio/contexts/StudioContext";
import { getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ReservaitonCalendar } from "@/features/reservation/commons/availability/components/ReservationCalendar";

export default function ReservationsAvailabilityPage() {
    const { currentStore } = useStore();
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
                router.push(`/reservation/${currentStore?.id}/${currentStudio?.id}/studioSelection/options`);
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
