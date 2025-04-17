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
export function createReservationTimeString(hours: string, minutes: string): string {
    if (hours === "0") {
        return `${minutes}分`;
    } else if (minutes === "0") {
        return `${hours}時間`;
    } else {
        return `${hours}時間${minutes}分`;
    }
}
