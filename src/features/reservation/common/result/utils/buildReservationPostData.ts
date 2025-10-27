import { PaymentMethod } from "@/constants/paymentMethod";
import { ReservationPostData } from "@/features/entries/reservation/types";
import { ReservationData } from "@/features/reservation/common/types/reservationData";

export const buildReservationPostData = (reservationData: ReservationData, userId: string, storeId: string): ReservationPostData => {
    const paymentMethodCode = reservationData.paymentMethod === PaymentMethod.LocalPayment ? "onsite" : "web_card";
    const equipmentList = reservationData.options.map((option) => {
        return {
            storeEquipmentId: option.id,
            quantity: option.count,
            rentalFee: option.rentalFee,
        };
    });

    return {
        userId: userId,
        startTime: reservationData.startTime,
        endTime: reservationData.endTime,
        participantCount: reservationData.participantCount,
        totalAmount: reservationData.totalAmount,
        equipmentRentalAmount: reservationData.equipmentRentalAmount,
        rentalAmount: reservationData.rentalAmount,
        reservationPackId: reservationData.packId,
        regularAmount: reservationData.regularAmount,
        paymentMethodCode: paymentMethodCode,
        storeId: storeId,
        equipments: equipmentList,
    };
};
