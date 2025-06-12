import { setReservationUrlPath } from "@/features/reservation/common/utils/reservaionLocalStorageUtils";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { getSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";

// 予約のセッション情報が存在しない場合のルーチング処理
export const checkReservationSessionExpired = (pathname: string, router: AppRouterInstance) => {
    const sessionData = getSessionInfo();

    if (!sessionData) {
        router.push(`/reservation/sessionError`);
        localStorage.removeItem("reservationData");
        setReservationUrlPath(pathname);
        return true;
    }

    return false;
};

// 予約のセッションがタイムアウトした場合のルーチング処理
export const checkReservationCookieTimeOut = (currentTime: number, allowedDuration: number, pathname: string, router: AppRouterInstance) => {
    const sessionData = getSessionInfo();

    if (currentTime - sessionData.timestamp > allowedDuration) {
        router.push(`/reservation/sessionError`);
        localStorage.removeItem("reservationData");
        setReservationUrlPath(pathname);
        return true;
    }

    return false;
};
