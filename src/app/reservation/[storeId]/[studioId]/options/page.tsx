"use client";

import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { ReservationOptionsList } from "@/features/reservation/commons/options/components/ResultRecordOptionItemOptionsPage";
import { deleteSessionInfo, getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { useStudio } from "@/features/reservation/selectedStudio/contexts/StudioContext";
import { OptionsReservationSubmitArea } from "@/features/reservation/selectedStudio/options/components/OptionsReservationSubmitArea";
import { setReservationUrlPath } from "@/utils/reservaionLocalStorageUtils";

export default function ReservationOptionPage() {
    const { currentStore } = useStore();
    const { currentStudio } = useStudio();
    const router = useRouter();
    const pathname = usePathname();
    const { reservationData } = useReservation();

    console.log("reservationData:options時点", reservationData);

    useEffect(() => {
        if (!reservationData.selectedDate || !reservationData.reservationStartTime || !reservationData.reservationEndTime) {
            deleteSessionInfo();
            alert("日付と時間は必ず設定してください");
            router.push(`/reservation/${currentStore?.id}/${currentStudio?.id}/availability`);
            localStorage.removeItem("reservationData");
            return;
        }

        const sessionData = getSessionInfo();
        console.log("sessionDataの中身Options時点", sessionData);

        if (!sessionData) {
            router.push(`/reservation/sessionExpired`);
            localStorage.removeItem("reservationData");
            setReservationUrlPath(pathname);
            return;
            1;
        }

        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;
        if (currentTime - sessionData.timestamp > allowedDuration) {
            router.push(`/reservation/sessionError`);
            localStorage.removeItem("reservationData");
            setReservationUrlPath(pathname);
            return;
        }

        if (sessionData.orderIndex === 3) {
            const answer = confirm("入力データが失われますがよろしいですか？");
            if (answer) {
                sessionData.orderIndex = 1;
            } else {
                router.push(`/reservation/${currentStore?.id}/${currentStore?.id}/payment`);
                return;
            }
        }

        if (sessionData.orderIndex !== 1 && sessionData.orderIndex !== 2) {
            router.push(`/reservation/reservationOrderError`);
            localStorage.removeItem("reservationData");
            return;
        }

        sessionData.lastVisitedPage = "options";
        sessionData.timestamp = currentTime;
        sessionData.orderIndex = 2;
        setSessionInfo(sessionData, 60 * 30);
    }, [router]);

    return (
        <>
            <h2 className="text-base font-bold mb-3 lg:text-lg">オプション機材</h2>
            <ReservationOptionsList />
            <OptionsReservationSubmitArea />
        </>
    );
}
