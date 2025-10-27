import { getWeekday } from "@/utils/dateUtils";
import { StartTimeSlot } from "@/features/reservation/common/availability/types/startTimeSlots";
import { ReservationUnavailableTimes } from "@/features/entries/reservation/types";
import dayjs from "dayjs";
import { EndTimeSlot } from "@/features/reservation/common/availability/types/endTimeSlots";

// 部屋ごとの予約可能な時間を出力する
export const getAvailableTimeSlots = (operatingHourStartDate: Date, operatingHourEndDate: Date, reservationUnavailableTimes: ReservationUnavailableTimes[], availableStartMinute: number) => {
    // まず営業時間から予約の可能な時間を配列で割り出す
    // 出力の単位はavailableStartMinuteで選択された値
    const reservableBusinessHours = generateTimeSlots(operatingHourStartDate, operatingHourEndDate, availableStartMinute);

    // 予約ができない時間帯を割り出して予約可能な時間枠のみ出力する
    const filteredReservableHours = unreservableTimeOutput(reservableBusinessHours, reservationUnavailableTimes);

    return filteredReservableHours;
};

// 営業時間から予約可能な時間を算出する
export const generateTimeSlots = (operatingHourStartDate: Date, operatingHourEndDate: Date, intervalMinutes: number): Date[] => {
    if (!Number.isFinite(intervalMinutes) || intervalMinutes <= 0) return [];

    const slots: Date[] = [];
    let cur = dayjs(operatingHourStartDate);
    const end = dayjs(operatingHourEndDate);

    while (cur.isBefore(end) || cur.isSame(end)) {
        slots.push(cur.toDate());
        cur = cur.add(intervalMinutes, "minute");
    }

    return slots;
};

// 予約ができない時間帯から最終的な予約可能な時間を出力する
const unreservableTimeOutput = (reservableBusinessHours: Date[], reservationUnavailableTimes: ReservationUnavailableTimes[]) => {
    const ranges = reservationUnavailableTimes.map(({ startTime, endTime }) => ({
        start: dayjs(startTime),
        end: dayjs(endTime),
    }));

    return reservableBusinessHours.filter((timeSlot) => {
        const t = dayjs(timeSlot);
        return !ranges.some(({ start, end }) => (t.isAfter(start) || t.isSame(start)) && t.isBefore(end));
    });
};

// 選択した日付をYYYY年MM月DD日(曜日)の形式でフォーマットする
export const formatSelectedDate = (selectedDate: string) => {
    return `${dayjs(selectedDate, "YYYY-MM-DD").format("YYYY年MM月DD日")}(${getWeekday(selectedDate)})`;
};

// セレクトボックスで選択された時間を計算して、何時間の予約かを算出する関数
export const reservationTimeCalculation = (reservationStartHour: string, reservationStartMinutes: string, reservationEndHour: string, reservationEndMinutes: string) => {
    const start = dayjs().hour(parseInt(reservationStartHour)).minute(parseInt(reservationStartMinutes)).second(0);
    const end = dayjs().hour(parseInt(reservationEndHour)).minute(parseInt(reservationEndMinutes)).second(0);

    const diffMinutes = end.diff(start, "minute");
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;

    return { hours: hours.toString(), minutes: minutes.toString() };
};

// HH:MM形式の時間を分単位で計算する
export const parseTimeToMinutes = (timeStr: string): number => {
    const [hourStr, minuteStr] = timeStr.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);
    return hour * 60 + minute;
};

// 選択された時間範囲が予約可能かどうかを判定する
export const reservableJudge = (reservationStartHour: string, reservationStartMinutes: string, reservationEndHour: string, reservationEndMinutes: string, timeSlots: StartTimeSlot[]): boolean => {
    const toMinutes = (h: string, m: string) => Number(h) * 60 + Number(m);
    const start = toMinutes(reservationStartHour, reservationStartMinutes);
    const end = toMinutes(reservationEndHour, reservationEndMinutes);

    const overlaps = timeSlots
        .filter((slot) => slot.status === "unavailable")
        .some((slot) => {
            const [hh, mm] = slot.time.split(":");
            const t = toMinutes(hh, mm);
            return start <= t && t < end;
        });

    return !overlaps;
};

// 10.0や36.0形式の営業時間をDate型に変換する
export const convertDecimalHourToDate = (operatingHourStart: number, operatingHourEnd: number, selectedDate: string) => {
    const startHours = Math.floor(operatingHourStart);
    const startMinutes = Math.round((operatingHourStart - startHours) * 60);
    const endHours = Math.floor(operatingHourEnd);
    const endMinutes = Math.round((operatingHourEnd - endHours) * 60);
    const businessStartDate = dayjs(selectedDate).hour(startHours).minute(startMinutes).second(0).millisecond(0).toDate();
    const businessEndDate = dayjs(selectedDate).hour(endHours).minute(endMinutes).second(0).millisecond(0).toDate();

    return { businessStartDate, businessEndDate };
};

// 取得したDate型変数をHH:MMの形式で格納する（timeSlot用）
export const formatDateToExtendedTimeString = (reservableDate: Date, selectedDate: string) => {
    const base = dayjs(selectedDate).startOf("day");
    const d = dayjs(reservableDate);
    const diffHour = d.diff(base, "hour");
    const minutes = d.minute();
    return `${String(diffHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

// HH:MMの形式からtimeSlots内の日付を取得する関数
export const findSlotDates = (targetTime: string, timeSlots: StartTimeSlot[] | EndTimeSlot[]) => {
    return timeSlots.find((slot) => {
        return slot.time === targetTime;
    })?.date;
};

export const isTimeAlignedToInterval = (reserveMinutes: number, reservationUnitMinute: number) => {
    const remainder = reserveMinutes % reservationUnitMinute;
    return remainder === 0;
};
