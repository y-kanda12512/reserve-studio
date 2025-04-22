"use client";

import { useReservation } from "@/features/reservation/contexts/ReservationContext";
import { ReservationOptionsList } from "@/features/reservation/options/components/ResultRecordOptionItemOptionsPage";
import { ReservationSubmitArea } from "@/features/reservation/options/components/ReservationSubmitArea";
import { deleteSessionInfo, getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ReservationOptionPage() {
    const params = useParams();
    const { studioId } = params;
    const router = useRouter();
    const { reservationData } = useReservation();

    console.log("reservationData:options時点", reservationData);

    useEffect(() => {
        // 1. reservationData の必須フィールドのチェック
        if (!reservationData.selectedDate || !reservationData.reservationStartTime || !reservationData.reservationEndTime) {
            deleteSessionInfo();
            alert("日付と時間は必ず設定してください");
            router.push(`/reservation/${studioId}/availability`);
            localStorage.removeItem("reservationData");
            return;
        }

        // 2. セッション情報のチェック
        const sessionData = getSessionInfo();
        console.log("sessionDataの中身Options時点", sessionData);

        if (!sessionData) {
            router.push(`/reservation/${studioId}/sessionExpired`);
            localStorage.removeItem("reservationData");
            return;
        }

        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;
        if (currentTime - sessionData.timestamp > allowedDuration) {
            router.push(`/reservation/${studioId}/sessionError`);
            localStorage.removeItem("reservationData");
            return;
        }

        if (sessionData.orderIndex === 3) {
            const answer = confirm("入力データが失われますがよろしいですか？");
            if (answer) {
                sessionData.orderIndex = 1;
            } else {
                router.push(`/reservation/${studioId}/payment`);
                return;
            }
        }

        // 4. 順番（orderIndex）のチェック
        if (sessionData.orderIndex !== 1 && sessionData.orderIndex !== 2) {
            router.push(`/reservation/${studioId}/reservationOrderError`);
            localStorage.removeItem("reservationData");
            return;
        }

        // 5. 正常な場合、セッション情報を更新
        sessionData.lastVisitedPage = "options";
        sessionData.timestamp = currentTime;
        sessionData.orderIndex = 2;
        setSessionInfo(sessionData, 60 * 30);
    }, [router]);

    return (
        <>
            <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-6 gap-y-6 lg:mt-10">
                <div className="w-full">
                    <h2 className="text-base font-bold mb-3 lg:text-lg">オプション機材</h2>
                    <ReservationOptionsList />
                    <ReservationSubmitArea />
                </div>
            </div>
        </>
    );
}
