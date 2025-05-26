import { ReservationDataFormatType } from "../types/reservationDataFormatType";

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
