import { getSessionInfo, setSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { BackCheckResult } from "../types/backCheckResult";

// オプション選択画面からのブラウザバック検知、ルーチング処理
export const reservationFirstBrowserBack = (currentIndex: number, redirectPath: string): BackCheckResult => {
    const sessionData = getSessionInfo();
    if (!sessionData) return { type: "none" };

    if (sessionData.orderIndex === currentIndex) {
        return { type: "needDecision", redirectPath };
    }
    return { type: "none" };
};

// オプション選択画面以降のブラウザバック検知、ルーチング処理
export const reservationStepBrowserBack = (currentIndex: number, setIndex: number, redirectPath: string, router: AppRouterInstance) => {
    const sessionData = getSessionInfo();
    if (!sessionData) {
        return false;
    }

    if (sessionData.orderIndex === currentIndex) {
        const answer = confirm("入力データが失われますがよろしいですか？");
        if (answer) {
            sessionData.orderIndex = setIndex;
            setSessionInfo(sessionData, 60 * 30);
        } else {
            router.push(redirectPath);
            return true;
        }
    }

    return false;
};
