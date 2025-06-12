export type ReservationUnavailableTimes = {
    startTime: string;
    endTime: string;
};

export type ReservationPostData = {
    userId: string;
    startTime: string | undefined;
    endTime: string | undefined;
    participantCount: number;
    totalAmount: number;
    equipmentRentalAmount: number;
    rentalAmount: number;
    reservationPackId: string | null;
    regularAmount: number;
    storeId: string;
};

export type PostReservationRes = {
    id: string;
    message: string;
    paymentIntentId: string;
    clientSecret: string;
};
