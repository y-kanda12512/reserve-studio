import { ReservationData } from "../../contexts/ReservationContext";

export const buildReservationPostData = (reservationData: ReservationData, userId: string, storeId: string, roomId: string) => {
    return {
        userId: userId,
        startTime: reservationData.startTime,
        endTime: reservationData.endTime,
        participantCount: reservationData.participantCount,
        totalAmount: reservationData.totalAmount,
        equipmentRentalAmount: reservationData.equipmentRentalAmount,
        reservationPackId: reservationData.packId,
        regularAmount: reservationData.regularAmount,
        storeId: storeId,
        roomId: roomId,
    };
};
