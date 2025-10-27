import { getSessionInfo, setSessionInfo } from "./reservationCookieUtils";
import { BackCheckResult } from "@/features/reservation/common/types/backCheckResult";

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
