import { ReservationUnavailableTimes } from "../types/reservationUnavailableTimes";
import { ReservationUnavailableTimesDateType } from "../types/reservationUnavailableTimesDateType";
import { TimeSlot } from "../types/timeSlot";

export async function fetchReservationTime(studioId: string, selectedDate: string) {
    if (!selectedDate) {
        console.warn("⚠️ selectedDate が未設定のため、リクエストをスキップします");
        return null;
    }

    try {
        const response = await fetch(`/api/reservations/${studioId}?date=${selectedDate}`);

        if (!response.ok) {
            console.error(`❌ API error: ${response.statusText}`);
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error("❌ Failed to fetch reservation data:", error);
        return null;
    }
}

// 部屋ごとの予約可能な時間を出力する
export function getAvailableTimeSlots(businessStartTime: string, businessEndTime: string, reservationUnavailableTimes: ReservationUnavailableTimes[], reservationTimeUnit: string) {
    // まず営業時間から予約の可能な時間を配列で割り出す
    // 出力の単位はreservationTimeUnitで選択された値
    const reservableBusinessHours: Date[] = reservableTimeOutputBusinessHours(businessStartTime, businessEndTime, reservationTimeUnit);

    // 予約ができない時間帯を割り出して予約可能な時間枠のみ出力する
    const reservableBusinessHoursAfterCalc = unreservableTimeOutput(reservableBusinessHours, reservationUnavailableTimes);

    return reservableBusinessHoursAfterCalc;
}

// 営業時間から予約可能な時間をreservationTimeUnitの単位で算出する
export function reservableTimeOutputBusinessHours(businessStartTime: string, businessEndTime: string, reservationTimeUnit: string) {
    // Date型の値を時間、分、秒で分ける
    const [startHours, startMinutes] = businessStartTime.split(":").map(Number);
    const [endHours, endMinutes] = businessEndTime.split(":").map(Number);

    const businessStartTimeDateType = new Date();
    businessStartTimeDateType.setHours(startHours, startMinutes, 0, 0);

    const businessEndTimeDateType = new Date();
    businessEndTimeDateType.setHours(endHours, endMinutes, 0, 0);

    const plusTimeUnit = reservationTimeUnit === "half_hour" ? 30 : 60;
    const reservableTimeBusinessHours: Date[] = [];

    for (const calcStartTime = new Date(businessStartTimeDateType); calcStartTime < businessEndTimeDateType; calcStartTime.setMinutes(calcStartTime.getMinutes() + plusTimeUnit)) {
        reservableTimeBusinessHours.push(new Date(calcStartTime));
    }
    return reservableTimeBusinessHours;
}

// 予約ができない時間帯から最終的な予約可能な時間を出力する
function unreservableTimeOutput(reservableBusinessHours: Date[], reservationUnavailableTimes: ReservationUnavailableTimes[]) {
    const reservationUnavailableTimesDateType: ReservationUnavailableTimesDateType[] = [];

    reservationUnavailableTimes.forEach((item) => {
        const [startHours, startMinutes] = item.startTime.split(":").map(Number);
        const [endHours, endMinutes] = item.endTime.split(":").map(Number);

        const reservationStartTime = new Date();
        reservationStartTime.setHours(startHours, startMinutes, 0, 0);

        const reservationEndTime = new Date();
        reservationEndTime.setHours(endHours, endMinutes, 0, 0);

        const reservationItem: ReservationUnavailableTimesDateType = { startTime: reservationStartTime, endTime: reservationEndTime };

        reservationUnavailableTimesDateType.push(reservationItem);
    });

    const reservableBusinessHoursAfterCalc: string[] = reservableBusinessHours.filter((timeSlot) => !reservationUnavailableTimesDateType.some((reservationUnavailableItem) => timeSlot >= reservationUnavailableItem.startTime && timeSlot < reservationUnavailableItem.endTime)).map((timeSlot) => timeSlot.toLocaleTimeString("ja-JP", { hour12: false, hour: "2-digit", minute: "2-digit" }));

    return reservableBusinessHoursAfterCalc;
}

export const formatSelectedDate = (selectedDate: string) => {
    const date = new Date(selectedDate);

    const daysOfWeek = ["日", "月", "火", "水", "木", "金", "土"];
    const dayOfWeek = daysOfWeek[date.getDay()];

    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();

    return `${year}年${month.toString().padStart(2, "0")}月${day.toString().padStart(2, "0")}日(${dayOfWeek})`;
};

// セレクトボックスで選択された時間を計算して、何時間の予約かを算出する関数
export function reservationTimeCalculation(reservationStartHour: string, reservationStartMinutes: string, reservationEndHour: string, reservationEndMinutes: string) {
    const reservationStartTime = new Date();
    reservationStartTime.setHours(parseInt(reservationStartHour), parseInt(reservationStartMinutes), 0, 0);

    const reservationEndTime = new Date();
    reservationEndTime.setHours(parseInt(reservationEndHour), parseInt(reservationEndMinutes), 0, 0);

    const differenceInMilliseconds = reservationEndTime.getTime() - reservationStartTime.getTime();

    const differenceInMinutes = differenceInMilliseconds / (1000 * 60);

    const hours = Math.floor(differenceInMinutes / 60);
    const minutes = differenceInMinutes % 60;

    return { hours: hours.toString(), minutes: minutes.toString(), totalMinutes: differenceInMinutes.toString() };
}

// 合計金額を算出する関数
export function totalAmountCalculation(totalReservationCalcMinute: string, amount: number): number {
    // 分単位の文字列を数値に変換
    const minutes = parseInt(totalReservationCalcMinute, 10);

    // 単位あたりの分数に応じた計算
    const factor = minutes / 60;

    const total = amount * factor;

    return total;
}

// HH:mm形式の時間を分単位で計算する
export function parseTimeToMinutes(timeStr: string): number {
    const [hourStr, minuteStr] = timeStr.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);
    return hour * 60 + minute;
}

export function reservableJudge(reservationStartHour: string, reservationStartMinutes: string, reservationEndHour: string, reservationEndMinutes: string, timeSlots: TimeSlot[]): boolean {
    const reservationStartTime = `${reservationStartHour}:${reservationStartMinutes}`;
    const reservationEndTime = `${reservationEndHour}:${reservationEndMinutes}`;

    return timeSlots.filter((slot) => slot.status === "unavailable").some((slot) => reservationStartTime <= slot.time && reservationEndTime > slot.time);
}
