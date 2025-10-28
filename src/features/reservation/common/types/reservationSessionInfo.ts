export interface ReservationSessionInfo {
    lastVisitedPage: "availability" | "options" | "payment" | "result";
    orderIndex: number;
    timestamp: number;
}
