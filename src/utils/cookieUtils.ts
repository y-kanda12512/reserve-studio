import { ReservationSessionInfo } from "@/features/reservation/common/types/reservationSessionInfo";
import nookies from "nookies";

// クッキーを削除する関数
export const deleteCookie = (cookieName: string) => {
    nookies.destroy(null, cookieName, { path: "/" });
};

export const setSessionInfo = (sessionInfo: ReservationSessionInfo, maxAge: number) => {
    nookies.set(null, "sessionInfo", JSON.stringify(sessionInfo), {
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge,
        path: "/",
    });
};

export const getSessionInfo = () => {
    const cookies = nookies.get(null);
    if (!cookies.sessionInfo) return null;

    try {
        return JSON.parse(cookies.sessionInfo);
    } catch {
        return null;
    }
};

export const deleteSessionInfo = () => {
    nookies.destroy(null, "sessionInfo", { path: "/" });
};
