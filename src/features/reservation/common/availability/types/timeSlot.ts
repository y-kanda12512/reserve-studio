export type TimeSlot = {
    time: string;
    status: "available" | "unavailable" | "selected";
    date: Date;
};
