import { deleteSessionInfo } from "./reservationCookieUtils";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { toast } from "react-toastify";
import { ReservationData } from "@/features/reservation/common/types/reservationData";

export const checkReservationSelectedDate = (reservationData: ReservationData, redirectPath: string, router: AppRouterInstance) => {
    if (!reservationData.selectedDate || !reservationData.startTime || !reservationData.endTime) {
        deleteSessionInfo();
        toast.error("日付と時間は必ず設定してください");
        localStorage.removeItem("reservationData");
        router.push(redirectPath);

        return true;
    }

    return false;
};
