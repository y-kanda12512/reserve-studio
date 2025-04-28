import { reservationSessionData } from "@/types/reservationSessionData";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { setReservationUrlPath } from "./reservaionLocalStorageUtils";
import { getSessionInfo } from "@/utils/cookieUtils";

// 予約ステップが正しい順番で遷移されない場合のルーチング処理
export const checkReservationStepOrder = (allowedIndexFirst: number, allowedIndexSecond: number, pathname: string, router: AppRouterInstance) => {
    const sessionData = getSessionInfo();

    if (sessionData.orderIndex !== allowedIndexFirst && sessionData.orderIndex !== allowedIndexSecond) {
        router.push(`/reservation/reservationOrderError`);
        localStorage.removeItem("reservationData");
        setReservationUrlPath(pathname);

        return true;
    }

    return false;
};
