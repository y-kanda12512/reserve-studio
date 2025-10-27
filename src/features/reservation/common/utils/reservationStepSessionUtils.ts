import { ReservationSessionInfo } from "@/features/reservation/common/types/reservationSessionInfo";
import { getSessionInfo, setSessionInfo } from "./reservationCookieUtils";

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
