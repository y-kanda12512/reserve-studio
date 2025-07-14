import { ReservationData } from "@/features/reservation/common/contexts/ReservationContext";
import { deleteSessionInfo, getSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { toast } from "react-toastify";

// オプション選択画面にてselectedDateが選択 されていない場合、日付選択画面へ移行する
export const checkReservationSelectedDate = (reservationData: ReservationData, redirectPath: string, router: AppRouterInstance) => {
    if (!reservationData.selectedDate || !reservationData.startTime || !reservationData.endTime) {
        deleteSessionInfo();
        toast.error("日付と時間は必ず設定してください");
        localStorage.removeItem("reservationData");
        router.push(redirectPath);

        const cookie = getSessionInfo();
        console.log("cookieの確認", cookie);
        return true;
    }

    return false;
};
