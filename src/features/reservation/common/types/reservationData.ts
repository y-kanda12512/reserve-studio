import { PaymentMethod } from "@/constants/paymentMethod";
import { ReservationOption } from "../options/types/reservationOption";
import { ReservationUnavailableTime } from "@/features/entries/reservation/types";

// ReservationData 型の定義
export type ReservationData = {
    // 選択日付（YYYY-MM-DD形式）
    selectedDate: string;
    // 予約開始時刻
    startTime: string;
    // 予約終了時刻
    endTime: string;
    // 予約人数
    participantCount: number;
    // パック名
    packName: string | null;
    // パックID
    packId: string | null;
    // 予約開始時刻（HH:MMの形式）
    startTimeOnly: string;
    // 予約終了時刻（HH:MMの形式）
    endTimeOnly: string;
    // オプション機材リスト
    options: ReservationOption[];
    // 支払い方法
    paymentMethod: PaymentMethod;
    // パック料金割適用前金額
    regularAmount: number;
    // パック料金割適用後金額
    rentalAmount: number;
    // オプション機材合計金額
    equipmentRentalAmount: number;
    // 合計金額（税込）
    totalAmount: number;
    // 部屋予約不可時間
    unavailableTimes?: ReservationUnavailableTime[];
};
