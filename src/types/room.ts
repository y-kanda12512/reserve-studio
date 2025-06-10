export interface Room {
    id: string;
    name: string;
    imageUrl1: string;
    operatingHourStart: number;
    operatingHourEnd: number;
    fllorArea?: string;
    availableStartMinute?: string;
    baseHourlyRate?: number;
}
