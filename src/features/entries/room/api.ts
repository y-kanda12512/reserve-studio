import { buildQueryString } from "@/utils/buildQueryString";
import { RoomDetail, RoomReservationInfo } from "./types";

export const getRoomReservationInfo = async (roomId: string): Promise<RoomReservationInfo> => {
    const queryString = buildQueryString({ isPublished: true, fields: ["id", "name", "imageUrl1", "availableStartMinute", "baseHourlyRate", "operatingHours", "reservationReleaseDateTime", "minReservationMinutes", "reservationUnitMinutes", "maxCapacity", "isPublished", "catchText", "description", "floorArea"] });
    const res = await fetch(`${process.env.API_URL}/rooms/${roomId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get room: ${res.status}`);
    }

    return res.json();
};

export const getRoomsReservationInfo = async (storeId: string): Promise<RoomReservationInfo[]> => {
    const queryString = buildQueryString({ isPublished: true, fields: ["id", "name", "imageUrl1", "availableStartMinute", "baseHourlyRate", "operatingHours", "reservationReleaseDateTime", "minReservationMinutes", "reservationUnitMinutes", "maxCapacity", "isPublished", "catchText", "description", "floorArea"] });
    const res = await fetch(`${process.env.API_URL}/stores/${storeId}/rooms?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get rooms: ${res.status}`);
    }

    return res.json();
};

export const getRoomDetail = async (roomId: string): Promise<RoomDetail> => {
    const queryString = buildQueryString({
        isPublished: true,
        fields: ["id", "storeId", "name", "floorArea", "imageUrl1", "imageUrl2", "imageUrl3", "imageUrl4", "catchText", "description", "notes", "availableStartMinute", "maxCapacity", "availableIndividualPractice", "availableMorningPack", "availableDayPack", "availableNightPack", "availableLockout", "operatingHours", "baseHourlyRate", "isPublished", "createdAt", "updatedAt"],
    });
    const res = await fetch(`${process.env.API_URL}/rooms/${roomId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get room: ${res.status}`);
    }

    return res.json();
};
