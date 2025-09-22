import { getSessionInfo, setSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { BackCheckResult } from "../types/backCheckResult";

// オプション選択画面からのブラウザバック検知、ルーチング処理
export const reservationBrowserBack = (currentIndex: number, redirectPath: string, ttlSec: number = 60 * 30): BackCheckResult => {
    const session = getSessionInfo();
    if (!session) return { type: "none" };

    const cameFromForward = session.orderIndex > currentIndex;

    if (session.orderIndex !== currentIndex) {
        session.orderIndex = currentIndex;
        setSessionInfo(session, ttlSec);
    }

    if (cameFromForward) {
        return { type: "needDecision", redirectPath };
    }
    return { type: "none" };
};
