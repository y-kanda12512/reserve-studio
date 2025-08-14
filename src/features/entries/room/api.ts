import { buildQueryString } from "@/utils/buildQueryString";
import { RoomDetail, RoomReservationInfo } from "./types";

export const getRoomReservationInfo = async (roomId: string): Promise<RoomReservationInfo> => {
    const queryString = buildQueryString({ fields: ["id", "name", "imageUrl1", "availableStartMinute", "baseHourlyRate", "operatingHours", "reservationReleaseDateTime", "minReservationMinutes", "reservationUnitMinutes"] });
    const response = await fetch(`${process.env.API_URL}/rooms/${roomId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get room: ${response.status}`);
    }

    return response.json();
};

export const getRoomsReservationInfo = async (storeId: string): Promise<RoomReservationInfo[]> => {
    const queryString = buildQueryString({ fields: ["id", "name", "imageUrl1", "availableStartMinute", "baseHourlyRate", "operatingHours", "reservationReleaseDateTime", "minReservationMinutes", "reservationUnitMinutes"] });
    const response = await fetch(`${process.env.API_URL}/stores/${storeId}/rooms?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get rooms: ${response.status}`);
    }

    return response.json();
};

export const getRoomDetail = async (roomId: string): Promise<RoomDetail> => {
    const queryString = buildQueryString({
        fields: ["id", "storeId", "name", "floorArea", "imageUrl1", "imageUrl2", "imageUrl3", "imageUrl4", "catchText", "description", "notes", "availableStartMinute", "maxCapacity", "availableIndividualPractice", "availableMorningPack", "availableDayPack", "availableNightPack", "availableLockout", "operatingHours", "baseHourlyRate", "isPublished", "createdAt", "updatedAt"],
    });
    const response = await fetch(`${process.env.API_URL}/rooms/${roomId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get room: ${response.status}`);
    }

    return response.json();
};
