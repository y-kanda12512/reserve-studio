import { BusinessHours } from "../store/types";

type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun" | "holiday";
type WeekdayType = "weekday" | "weekend_holiday" | "holiday";
interface DailyOperatingHour {
    weekdayType: WeekdayType;
    startTime: number;
    endTime: number;
    isClosed: boolean;
}
type OperatingHours = Record<DayKey, DailyOperatingHour>;

// 予約画面で必要な部屋情報
export type RoomReservationInfo = {
    id: string;
    name: string;
    imageUrl1: string;
    fllorArea?: string;
    availableStartMinute?: string;
    baseHourlyRate?: number;
};

export type RoomInfo = {
    id: string;
    name: string;
    imageUrl1: string;
    floorArea: number;
};

export type RoomDetail = {
    id: string;
    storeId: string;
    name: string;
    floorArea: number;
    imageUrl1: string;
    imageUrl2: string;
    imageUrl3: string;
    imageUrl4: string;
    catchText: string;
    description: string;
    notes: string;
    availableStartMinute: string;
    maxCapacity: number;
    availableIndividualPractice: boolean;
    availableMorningPack: boolean;
    availableDayPack: boolean;
    availableNightPack: boolean;
    availableLockout: boolean;
    operatingHours: BusinessHours;
    baseHourlyRate: number;
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
};
