import { BusinessHours } from "../store/types";

export type DayKey = "sun" | "mon" | "thu" | "wed" | "tue" | "fri" | "sat" | "holiday";
type WeekdayType = "weekday" | "weekend_holiday" | "holiday";
interface DailyOperatingHour {
    weekdayType: WeekdayType;
    startTime: number;
    endTime: number;
    isClosed: boolean;
}
type OperatingHours = Record<DayKey, DailyOperatingHour>;

export type RoomReservationInfo = {
    id: string;
    name: string;
    imageUrl1: string;
    startIntervalMinutes: number;
    baseHourlyRate: number;
    operatingHours: OperatingHours;
    reservationReleaseDateTime: string;
    minReservationMinutes: number;
    reservationUnitMinutes: number;
    maxCapacity: number;
    isPublished: boolean;
    catchText: string;
    description: string;
    floorArea: number;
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
