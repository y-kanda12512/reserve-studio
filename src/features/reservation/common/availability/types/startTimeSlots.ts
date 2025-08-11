export type StartTimeSlot = {
    time: string;
    status: "available" | "unavailable" | "selected";
    date: Date;
};
