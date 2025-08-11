// 合計金額を千の単位で「,」付きで出力関数
export function createReservationTotalAmountString(totalAmount: number): string {
    const totalAmountString = totalAmount.toString();

    // 数字以外が含まれている場合はそのまま返すか、適宜処理する
    if (!/^\d+$/.test(totalAmountString)) return totalAmountString;

    // 4桁未満の場合はそのまま返す
    if (totalAmountString.length < 4) return totalAmountString;

    // 正規表現で3桁ごとにカンマを挿入
    return totalAmountString.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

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
