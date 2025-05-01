export interface Room {
    id: string;
    name: string;
    imageUrlFirst: string;
    businessStartTime?: string;
    businessEndTime?: string;
    area?: string;
    reservationTimeUnit?: string;
    amount?: number;
}
