"use client";

import { ReservationCalendar } from "@/features/reservation/availability/components/ReservationCalendar";
import { ReservationDetails } from "@/features/reservation/availability/components/ReservationDetails";
import { ReservationSubmitArea } from "@/features/reservation/availability/components/ReservationSubmitArea";
import { useReservation } from "@/features/reservation/contexts/ReservationContext";
import { getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ReservationsAvailabilityPage() {
    const params = useParams();
    const { studioId } = params;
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
                router.push(`/reservation/${studioId}/options`);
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
            <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-[24px] gap-y-[24px] lg:mt-[40px]">
                <div className="w-full lg:pt-0 lg:border-t-0">
                    <ReservationCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate}></ReservationCalendar>
                    <ReservationDetails selectedDate={selectedDate} reservationStartTime={reservationStartTime} setReservationStartTime={setReservationStartTime} setReservationEndTime={setReservationEndTime} numberOfPeoPle={numberOfPeoPle} setNumberOfPeoPle={setNumberOfPeoPle} totalAmount={totalAmount} setTotalAmount={setTotalAmount}></ReservationDetails>
                    <ReservationSubmitArea selectedDate={selectedDate} reservationStartTime={reservationStartTime} reservationEndTime={reservationEndTime} numberOfPeoPle={numberOfPeoPle} totalAmount={totalAmount} />
                </div>
            </div>
        </>
    );
}
