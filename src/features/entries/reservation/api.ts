import { buildQueryString } from "@/utils/buildQueryString";
import { PostReservationResponse, ReservationPostData, ReservationUnavailableTimes, UserReservation, UserReservationDetail } from "./types";

export const getUserReservationDetail = async (reservationId: string): Promise<UserReservationDetail> => {
    const queryString = buildQueryString({
        fields: [
            "id",
            "reservationNumber",
            "storePostalCode",
            "storeAddress",
            "storeName",
            "storePhone",
            "companyInvoiceRegistrationNumber",
            "roomName",
            "status",
            "startTime",
            "endTime",
            "participantCount",
            "storeHasParking",
            "reservationPackName",
            "equipments",
            "discountRoomAmount",
            "baseRoomAmount",
            "taxRate",
            "taxAmount",
            "subtotalAmount",
            "totalAmount",
            "paymentMethodName",
            "userName",
            "userNameKana",
            "userPostalCode",
            "userAddress",
            "userPhoneNumber",
            "isReceiptIssued",
        ],
    });
    const response = await fetch(`${process.env.API_URL}/reservations/${reservationId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get reservation: ${response.status}`);
    }

    return response.json();
};

export const getReservationUnavailableTimes = async (roomId: string, selectedDate: string): Promise<ReservationUnavailableTimes[]> => {
    const queryString = buildQueryString({ date: selectedDate, fields: ["startTime", "endTime"] });
    const response = await fetch(`/api/rooms/${roomId}/reservations?${queryString}`, { cache: "no-store" });

    if (!response.ok) {
        throw new Error(`Failed to get reservations: ${response.status}`);
    }

    return response.json();
};

export const postReservation = async (reservationPostData: ReservationPostData, roomId: string, idToken: string): Promise<PostReservationResponse> => {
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
    const response = await fetch(`/api/reservations/${reservationId}`, {
        method: "PATCH",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
    });

    if (!response.ok) {
        throw new Error(`Failed to patch user: ${response.status}`);
    }
};

export const getUserReservations = async (userId: string, idToken: string): Promise<UserReservation[]> => {
    const queryString = buildQueryString({ status: "confirmed,completed,cancelled", includeStats: false, fields: ["id", "reservationNumber", "storeId", "roomId", "status", "startTime", "endTime", "participantCount", "totalAmount", "paymentMethodCode", "storeName", "storePhone", "roomName", "roomImageUrl", "prefectureName", "areaName"] });
    const response = await fetch(`${process.env.API_URL}/users/${userId}/reservations?${queryString}`, {
        method: "GET",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
    });

    if (response.status === 404) {
        return [];
    }

    if (!response.ok) {
        throw new Error(`Failed to fetch reserved reservations: ${response.status}`);
    }

    const data: { reservations: UserReservation[] } = await response.json();
    return data.reservations ?? [];
};

export const cancelReservation = async (reservationId: string, idToken: string) => {
    const response = await fetch(`/api/reservations/${reservationId}`, {
        method: "POST",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
    });

    return response.json();
};
