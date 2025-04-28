import { ReservationData } from "@/features/reservation/commons/contexts/ReservationContext";
import { reservationSessionData } from "@/types/reservationSessionData";
import { getSessionInfo } from "@/utils/cookieUtils";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

// オプション選択画面からのブラウザバック検知、ルーチング処理
export const reservationFirstBrowserBack = (currentIndex: number, redirectPath: string, defaultData: ReservationData, setReservationData: (data: Partial<ReservationData>) => void, router: AppRouterInstance) => {
    const sessionData = getSessionInfo();

    if (!sessionData) {
        return false;
    }

    if (sessionData.orderIndex === currentIndex) {
        const answer = confirm("入力データが失われますがよろしいですか？");
        if (answer) {
            localStorage.removeItem("reservationData");
            setReservationData(defaultData);
        } else {
            router.push(redirectPath);
            return true;
        }
    }

    return false;
};

// オプション選択画面以降のブラウザバック検知、ルーチング処理
export const reservationStepBrowserBack = (currentIndex: number, setIndex: number, redirectPath: string, router: AppRouterInstance) => {
    const sessionData = getSessionInfo();

    if (!sessionData) return;

    if (sessionData.orderIndex === currentIndex) {
        const answer = confirm("入力データが失われますがよろしいですか？");
        if (answer) {
            sessionData.orderIndex = setIndex;
        } else {
            router.push(redirectPath);
            return true;
        }
    }

    return false;
};
