import { RoomReservationInfo } from "@/features/entries/room/types";
import { Dayjs } from "dayjs";

export type PendingRange = {
    roomId: string;
    startTime: Dayjs;
    endTime: Dayjs;
    selectedRoom: RoomReservationInfo;
};
