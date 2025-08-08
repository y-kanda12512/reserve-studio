import { RoomInfo } from "../room/types";

export type StoreReservationInfo = {
    id: string;
    name: string;
    hasParking: boolean;
    isShowPhoneIcon: boolean;
    phoneIconDisplayDelayTime: number;
    phoneNumber: string;
    headerImageUrl: string;
    businessHours: BusinessHours[];
};

export type BusinessHours = {
    weekdayType: string;
    daysOfWeek?: string;
    dayType?: string;
    startTime: number;
    endTime: number;
    isClosed: boolean;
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
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
    rooms: RoomInfo[];
    businessHours: BusinessHours[];
    groupedBusinessHours: BusinessHours[];
    closedDays: string;
};
