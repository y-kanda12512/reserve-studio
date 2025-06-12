import { getSessionInfo, setSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { ReservationSessionInfo } from "../types/ReservationSessionInfo";

// 予約時点のセッションを記録
export const setReservationSession = () => {
    const sessionData: ReservationSessionInfo = {
        lastVisitedPage: "availability",
        orderIndex: 1,
        timestamp: Date.now(),
    };
    setSessionInfo(sessionData, 60 * 30);
};

// ステップが進み予約のセッション情報を更新する
export const updateReservationSession = (currentTime: number, lastVisitedPage: string, nextIndex: number) => {
    const sessionData = getSessionInfo();

    if (sessionData) {
        sessionData.lastVisitedPage = lastVisitedPage;
        sessionData.timestamp = currentTime;
        sessionData.orderIndex = nextIndex;
        setSessionInfo(sessionData, 60 * 30);
    }
};
