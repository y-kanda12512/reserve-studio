import { RoomInfo } from "../room/types";

export type ReservationStoreInfo = {
    id: string;
    name: string;
    hasParking: boolean;
    headerImageUrl: string;
};

export type StoreDetail = {
    id: string;
    companyId: string;
    name: string;
    catchText: string;
    description: string;
    notes: string;
    postalCode: string;
    prefectureCode: string;
    prefectureName: string;
    city: string;
    addressLine1: string;
    addressLine2: string;
    phone: string;
    slug: string;
    themeColorCode: string;
    headerImageUrl: string;
    thumbnailImageUrl: string;
    accessCar: string;
    accessTrain: string;
    accessBus: string;
    accessOther: string;
    snsUrlX: string;
    snsUrlInstagram: string;
    snsUrlTiktok: string;
    hasParking: boolean;
    businessHourStart: number;
    businessHourEnd: number;
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
    rooms: RoomInfo[];
};
