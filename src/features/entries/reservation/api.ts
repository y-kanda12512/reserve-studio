import { buildQueryString } from "@/utils/buildQueryString";
import { PostReservationResponse, ReservationPostData, ReservationUnavailableTimes, UserReservation, UserReservationDetail } from "./types";
import { ReservationAlreadyExistsError } from "@/errors/reservationAlreadyExistsError";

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
            "paymentMethodCode",
            "paymentMethodName",
            "userName",
            "userNameKana",
            "userPostalCode",
            "userAddress",
            "userPhoneNumber",
            "isReceiptIssued",
        ],
    });
    const res = await fetch(`${process.env.API_URL}/reservations/${reservationId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get reservation: ${res.status}`);
    }

    return res.json();
};

export const getReservationUnavailableTimes = async (roomId: string, selectedDate: string): Promise<ReservationUnavailableTimes[]> => {
    const queryString = buildQueryString({ date: selectedDate, fields: ["startTime", "endTime"] });
    const res = await fetch(`/api/rooms/${roomId}/reservations?${queryString}`, { cache: "no-store" });

    if (!res.ok) {
        throw new Error(`Failed to get reservations: ${res.status}`);
    }

    return res.json();
};

export const postReservation = async (reservationPostData: ReservationPostData, roomId: string, idToken: string): Promise<PostReservationResponse> => {
    const res = await fetch(`/api/rooms/${roomId}/reservations`, {
        method: "POST",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(reservationPostData),
    });

    if (res.status === 409) {
        throw new ReservationAlreadyExistsError();
    }

    if (!res.ok) {
        throw new Error(`Failed to post reservation: ${res.status}`);
    }

    return res.json();
};

export const patchReservation = async (reservationId: string, idToken: string, updates: Record<string, unknown>) => {
    const res = await fetch(`/api/reservations/${reservationId}`, {
        method: "PATCH",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
    });

    if (!res.ok) {
        throw new Error(`Failed to patch reservation: ${res.status}`);
    }
};

export const getUserReservations = async (userId: string, idToken: string): Promise<UserReservation[]> => {
    const queryString = buildQueryString({ status: "confirmed,completed,cancelled", includeStats: false, fields: ["id", "reservationNumber", "storeId", "roomId", "status", "startTime", "endTime", "participantCount", "totalAmount", "paymentMethodCode", "storeName", "storePhone", "roomName", "roomImageUrl", "prefectureName"] });
    const res = await fetch(`${process.env.API_URL}/users/${userId}/reservations?${queryString}`, {
        method: "GET",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
    });

    if (res.status === 404) {
        return [];
    }

    if (!res.ok) {
        throw new Error(`Failed to fetch reservations: ${res.status}`);
    }

    const data: { reservations: UserReservation[] } = await res.json();
    return data.reservations ?? [];
};

export const cancelReservation = async (reservationId: string, idToken: string) => {
    const res = await fetch(`/api/reservations/${reservationId}`, {
        method: "POST",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
    });

    if (!res.ok) {
        throw new Error(`Failed to calcel reservation: ${res.status}`);
    }

    return res.json();
};
