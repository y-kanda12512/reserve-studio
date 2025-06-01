// 予約画面で必要な部屋情報
export type RoomReservationInfo = {
    id: string;
    name: string;
    imageUrl1: string;
    operatingHourStart: number;
    operatingHourEnd: number;
    fllorArea?: string;
    availableStartMinute?: string;
    baseHourlyRate?: number;
};
