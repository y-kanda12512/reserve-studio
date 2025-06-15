import { ReservationPostData } from "./types";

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
