import { getWeekday } from "@/utils/dateUtils";
import { ReservationUnavailableTimes } from "../availability/types/reservationUnavailableTimes";
import { TimeSlot } from "../availability/types/timeSlot";
import { buildQueryString } from "@/utils/buildQueryString";
import { EstimateRequestBody } from "../availability/types/estimateRequestBody";

// 選択された日付の予約時間をバックエンドより取得する
export const fetchReservationTime = async (roomId: string, selectedDate: string) => {
    if (!selectedDate) {
        console.warn("⚠️ selectedDate が未設定のため、リクエストをスキップします");
        return null;
    }

    console.log("fetchReservationTime処理スタート");

    const initialQueryParams = {
        date: selectedDate,
        fields: ["startTime", "endTime"],
    };

    const qs = buildQueryString(initialQueryParams);

    try {
        const res = await fetch(`/api/rooms/${roomId}/reservations?${qs}`);

        if (!res.ok) {
            console.error(`❌ API error: ${res.statusText}`);
            return null;
        }

        return await res.json();
    } catch (error) {
        console.error("❌ Failed to fetch reservation data:", error);
        return null;
    }
};

export const postEstimateApi = async (estimateRequestBody: EstimateRequestBody, idToken: string) => {
    try {
        const res = await fetch("/api/reservations/estimate", {
            method: "POST",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(estimateRequestBody),
        });

        console.log("postEstimateレスポンス結果", res);

        if (!res.ok) {
            const errorBody = await res.json().catch(() => ({}));
            console.error("予約情報送信エラー:", res.status, errorBody);
            throw new Error(`予約情報送信に失敗しました (status: ${res.status})`);
        }

        return await res.json();
    } catch (error) {
        console.error("予約情報送信に失敗しました:", error);
        throw error;
    }
};

// 部屋ごとの予約可能な時間を出力する
export const getAvailableTimeSlots = (operatingHourStartDate: Date, operatingHourEndDate: Date, reservationUnavailableTimes: ReservationUnavailableTimes[], availableStartMinute: string) => {
    // まず営業時間から予約の可能な時間を配列で割り出す
    // 出力の単位はavailableStartMinuteで選択された値
    const reservableBusinessHours = reservableTimeOutputBusinessHours(operatingHourStartDate, operatingHourEndDate, availableStartMinute);

    // 予約ができない時間帯を割り出して予約可能な時間枠のみ出力する
    const filteredReservableHours = unreservableTimeOutput(reservableBusinessHours, reservationUnavailableTimes);

    return filteredReservableHours;
};

// 営業時間から予約可能な時間をavailableStartMinuteの単位で算出する
export const reservableTimeOutputBusinessHours = (operatingHourStartDate: Date, operatingHourEndDate: Date, availableStartMinute: string) => {
    const plusTimeUnit = availableStartMinute === "30" ? 30 : 60;
    const reservableTimeBusinessHours = [];

    // 予約時間の単位で+していき、関数の戻り値であるreservableTimeBusinessHoursに追加する
    for (const calcStartTime = new Date(operatingHourStartDate); calcStartTime <= operatingHourEndDate; calcStartTime.setMinutes(calcStartTime.getMinutes() + plusTimeUnit)) {
        reservableTimeBusinessHours.push(new Date(calcStartTime));
    }

    return reservableTimeBusinessHours;
};

// 予約ができない時間帯から最終的な予約可能な時間を出力する
const unreservableTimeOutput = (reservableBusinessHours: Date[], reservationUnavailableTimes: ReservationUnavailableTimes[]) => {
    const reservationTimesDates = reservationUnavailableTimes.map((reservationUnavailableTime) => {
        return { startTime: new Date(reservationUnavailableTime.startTime), endTime: new Date(reservationUnavailableTime.endTime) };
    });

    const filteredReservableHours = reservableBusinessHours.filter((timeSlot) => !reservationTimesDates.some((reservationTimesDate) => timeSlot >= reservationTimesDate.startTime && timeSlot < reservationTimesDate.endTime));

    return filteredReservableHours;
};

// 選択した日付をYYYY年MM月DD日(曜日)の形式でフォーマットする
export const formatSelectedDate = (selectedDate: string) => {
    const date = new Date(selectedDate);
    const dayOfWeek = getWeekday(selectedDate);

    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return `${year}年${month.toString().padStart(2, "0")}月${day.toString().padStart(2, "0")}日(${dayOfWeek})`;
};

// セレクトボックスで選択された時間を計算して、何時間の予約かを算出する関数
export const reservationTimeCalculation = (reservationStartHour: string, reservationStartMinutes: string, reservationEndHour: string, reservationEndMinutes: string) => {
    const reservationStartTime = new Date();
    reservationStartTime.setHours(parseInt(reservationStartHour), parseInt(reservationStartMinutes), 0, 0);

    const reservationEndTime = new Date();
    reservationEndTime.setHours(parseInt(reservationEndHour), parseInt(reservationEndMinutes), 0, 0);

    const differenceInMilliseconds = reservationEndTime.getTime() - reservationStartTime.getTime();

    const differenceInMinutes = differenceInMilliseconds / (1000 * 60);

    const hours = Math.floor(differenceInMinutes / 60);
    const minutes = differenceInMinutes % 60;

    return { hours: hours.toString(), minutes: minutes.toString(), totalMinutes: differenceInMinutes.toString() };
};

// 合計金額を算出する関数
// export const totalAmountCalculation = (totalReservationCalcMinute: string, baseHourlyRate: number): number => {
//     // 分単位の文字列を数値に変換
//     const minutes = parseInt(totalReservationCalcMinute, 10);

//     // 単位あたりの分数に応じた計算
//     const factor = minutes / 60;

//     const total = baseHourlyRate * factor;

//     return total;
// };

// HH:MM形式の時間を分単位で計算する
export const parseTimeToMinutes = (timeStr: string): number => {
    const [hourStr, minuteStr] = timeStr.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);
    return hour * 60 + minute;
};

// 選択された時間範囲が予約可能かどうかを判定する
export const reservableJudge = (reservationStartHour: string, reservationStartMinutes: string, reservationEndHour: string, reservationEndMinutes: string, timeSlots: TimeSlot[]): boolean => {
    const reservationStartTime = `${reservationStartHour}:${reservationStartMinutes}`;
    const reservationEndTime = `${reservationEndHour}:${reservationEndMinutes}`;

    return timeSlots.filter((slot) => slot.status === "unavailable").some((slot) => reservationStartTime <= slot.time && reservationEndTime > slot.time);
};

// 10.0や36.0形式の営業時間をDate型に変換する
export const convertDecimalHourToDate = (operatingHourStart: number, operatingHourEnd: number, selectedDate: string) => {
    const startHours = Math.floor(operatingHourStart);
    const startMinutes = Math.round((operatingHourStart - startHours) * 60);

    const endHours = Math.floor(operatingHourEnd);
    const endMinutes = Math.round((operatingHourEnd - endHours) * 60);

    const businessStartDate = new Date(selectedDate);
    businessStartDate.setHours(startHours, startMinutes, 0, 0);

    const businessEndDate = new Date(selectedDate);
    businessEndDate.setHours(endHours, endMinutes, 0, 0);

    return { businessStartDate, businessEndDate };
};

// 取得したDate型変数をHH:MMの形式で格納する（timeSlot用）
export const formatDateToExtendedTimeString = (reservableDate: Date, selectedDate: string) => {
    const [year, month, day] = selectedDate.split("-").map(Number);
    const baseDate = new Date(year, month - 1, day);

    const diffHour = Math.floor((reservableDate.getTime() - baseDate.getTime()) / 3_600_000);

    const minutes = reservableDate.getMinutes();

    return `${String(diffHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

// HH:MMの形式からtimeSlots内の日付を取得する関数
export const findSlotDates = (targetTime: string, timeSlots: TimeSlot[]) => {
    return timeSlots.find((slot) => {
        return slot.time === targetTime;
    })?.date;
};
