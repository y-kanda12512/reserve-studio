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
    if (!response.ok) {
        throw new Error(`Failed to get reservations: ${response.status}`);
    }

    return response.json();
};

export const getReservations = async (roomId: string, qs?: string) => {
    const response = await fetch(`/api/rooms/${roomId}/reservations${qs ? `?${qs}` : ""}`);

    if (!response.ok) {
        throw new Error(`Failed to get reservations: ${response.status}`);
    }

    return response.json();
};

export const postReservation = async (reservationPostData: ReservationPostData, roomId: string, idToken: string) => {
    const response = await fetch(`/api/rooms/${roomId}/reservations`, {
        method: "POST",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(reservationPostData),
    });

    if (!response.ok) {
        throw new Error(`Failed to post reservation: ${response.status}`);
    }

    return response.json();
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
