import { ReservationData } from "../../contexts/ReservationContext";
import { ReservationDataFormatType } from "../types/reservationDataFormatType";
import { generateReservationNumber } from "./generateReservationNumber";

export const reservationDataFormat = (userId: string, studioId: string, data: ReservationData) => {
    return {
        userId: parseInt(userId, 10),
        studioId: parseInt(studioId, 10),
        reservationStatusId: 1,
        reservationNumber: generateReservationNumber(),
        reservationDate: data.selectedDate,
        startTime: data.reservationStartTime,
        endTime: data.reservationEndTime,
        numberOfPeople: data.numberOfPeoPle,
    };
};

export async function registerReservation(data: ReservationDataFormatType) {
    try {
        const response = await fetch("/api/reservation/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "予約情報の登録に失敗しました。");
        }

        alert("予約情報が登録されました。");
    } catch (error) {
        if (error instanceof Error) {
            alert(error.message || "予約情報の登録に失敗しました。もう一度お試しください。");
        } else {
            alert("予約情報の登録に失敗しました。。もう一度お試しください。");
        }
    }
}
