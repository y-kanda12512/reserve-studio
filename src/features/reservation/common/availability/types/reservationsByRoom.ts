import { ReservationUnavailableTime } from "@/features/entries/reservation/types";

export type ReservationsByRoom = Record<string, ReservationUnavailableTime[]>;
