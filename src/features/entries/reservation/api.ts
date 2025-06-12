import { ReservationPostData } from "./types";

export const getReservation = async (reservationId: string, qs?: string) => {
    try {
        const res = await fetch(`/api/reservations/${reservationId}${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch reservations: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("予約データの取得に失敗しました:", error);
        throw error;
    }
};

export const getReservations = async (roomId: string, qs?: string) => {
    try {
        const res = await fetch(`/api/rooms/${roomId}/reservations${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch reservations: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("予約データの取得に失敗しました:", error);
        throw error;
    }
};

export const postReservation = async (reservationPostData: ReservationPostData, roomId: string, idToken: string) => {
    try {
        const res = await fetch(`/api/rooms/${roomId}/reservations`, {
            method: "POST",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(reservationPostData),
        });

        console.log("reservationsPostレスポンス結果", res);

        console.log("レスポンスのBODY", res.body);

        if (!res.ok) {
            const errorBody = await res.json().catch(() => ({}));
            console.error("予約情報送信エラー:", res.status, errorBody);
            throw new Error(`予約情報送信に失敗しました (status: ${res.status})`);
        }

        const data = await res.json();
        return data;
    } catch (error) {
        console.error("予約情報送信に失敗しました:", error);
        throw error;
    }
};

export const patchReservation = async (reservationId: string, idToken: string, updates: Record<string, unknown>) => {
    try {
        const res = await fetch(`/api/reservations/${reservationId}`, {
            method: "PATCH",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updates),
        });

        if (!res.ok) {
            throw new Error(`Failed to patch user: ${res.status}`);
        }
    } catch (error: unknown) {
        console.error(error);
        throw error;
    }
};

export const getUserReservations = async (userId: string, qs: string, idToken: string) => {
    try {
        const res = await fetch(`/api/users/${userId}/reservations${qs ? `?${qs}` : ""}`, {
            method: "GET",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch reserved reservations: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("予約済みデータ取得に失敗しました:", error);
        throw error;
    }
};
