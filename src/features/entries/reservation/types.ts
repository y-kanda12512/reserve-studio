import { EquipmentDetail } from "../equipment/types";

export type ReservationUnavailableTimes = {
    startTime: string;
    endTime: string;
};

export type EquipmentList = {
    storeEquipmentId: string;
    quantity: number;
    rentalFee: number;
};

export type ReservationPostData = {
    userId: string;
    startTime: string | undefined;
    endTime: string | undefined;
    participantCount: number;
    storeId: string;
    totalAmount: number;
    equipmentRentalAmount: number;
    rentalAmount: number;
    reservationPackId: string | null;
    regularAmount: number;
    paymentMethodCode: string;
    equipments: EquipmentList[];
};

export type UserReservation = {
    id: string;
    reservationNumber: string;
    storeId: string;
    roomId: string;
    status: string;
    startTime: string;
    endTime: string;
    participantCount: number;
    totalAmount: number;
    paymentMethodCode: string;
    storeName: string;
    storePhone: string;
    roomName: string;
    roomImageUrl: string;
    prefectureName: string;
    areaName: string;
};

export type UserReservationDetail = {
    id: string;
    reservationNumber: string;
    storePostalCode: string;
    storeAddress: string;
    storeName: string;
    storePhone: string;
    companyInvoiceRegistrationNumber: string;
    roomName: string;
    status: string;
    startTime: string;
    endTime: string;
    participantCount: number;
    storeHasParking: string;
    reservationPackName: string;
    equipments: EquipmentDetail[];
    discountRoomAmount: number;
    baseRoomAmount: number;
    taxRate: number;
    taxAmount: number;
    subtotalAmount: number;
    totalAmount: number;
    paymentMethodCode: string;
    paymentMethodName: string;
    userName: string;
    userNameKana: string;
    userPostalCode: string;
    userAddress: string;
    userPhoneNumber: string;
    isReceiptIssued: boolean;
};

export type PostReservationResponse = {
    id: string;
    message: string;
    paymentIntentId: string;
    clientSecret: string;
};
