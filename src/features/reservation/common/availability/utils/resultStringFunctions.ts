// 予約時間をフォーマットして出力する関数
export function createReservationTimeString(hour: string, minute: string): string {
    if (hour === "0") {
        return `${minute}分`;
    } else if (minute === "0") {
        return `${hour}時間`;
    } else {
        return `${hour}時間${minute}分`;
    }
}
