import { ReservationData } from "@/features/reservation/commons/contexts/ReservationContext";
import { deleteSessionInfo, getSessionInfo } from "@/utils/cookieUtils";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

// オプション選択画面にてselectedDateが選択 されていない場合、日付選択画面へ移行する
export const checkReservationSelectedDate = (reservationData: ReservationData, redirectPath: string, router: AppRouterInstance) => {
    if (!reservationData.selectedDate || !reservationData.reservationStartTime || !reservationData.reservationEndTime) {
        deleteSessionInfo();
        alert("日付と時間は必ず設定してください");
        localStorage.removeItem("reservationData");
        router.push(redirectPath);

        const cookie = getSessionInfo();
        console.log("cookieの確認", cookie);
        return true;
    }

    return false;
};
