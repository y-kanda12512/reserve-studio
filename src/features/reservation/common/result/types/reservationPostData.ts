export type ReservationPostData = {
    userId: string;
    storeId: string;
    roomId: string;
    startTime: string;
    endTime: string;
    baseAmount: number;
    taxAmount: number;
    totalAmount: string;
    paymentMethod: string;
};
