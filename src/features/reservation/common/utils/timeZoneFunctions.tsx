import { getWeekday } from "@/utils/dateUtils";
import { ReservationUnavailableTime } from "@/features/entries/reservation/types";
import dayjs from "dayjs";
import { EndTimeSlot } from "@/features/reservation/common/availability/types/endTimeSlots";
import { StartTimeSlot } from "../availability/types/startTimeSlots";
import { ReservationValidationErrors } from "../availability/types/reservationValidationErrors";

// 部屋ごとの予約可能な時間を出力する
export const getAvailableTimeSlots = (operatingHourStartDate: Date, operatingHourEndDate: Date, reservationUnavailableTimes: ReservationUnavailableTime[], availableStartMinute: number) => {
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
const unreservableTimeOutput = (reservableBusinessHours: Date[], reservationUnavailableTimes: ReservationUnavailableTime[]) => {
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

export const parseExtendedTimeToMinutes = (t: string) => {
    const [hh, mm] = t.split(":");
    if (hh == null || mm == null) return NaN;
    return Number(hh) * 60 + Number(mm);
};

/** selectedDate の 00:00 を基準に、拡張時刻("25:00")の Date を作る */
export const buildDateFromExtendedTime = (selectedDate: string, t: string) => {
    const minutes = parseExtendedTimeToMinutes(t);
    if (!Number.isFinite(minutes)) return null;
    return dayjs(selectedDate).startOf("day").add(minutes, "minute").toDate();
};

/** 予約不可時間と重なるか（少しでも重なったら true） */
export const hasOverlapUnavailable = (start: Date, end: Date, unavailable: ReservationUnavailableTime[]) => {
    const s = dayjs(start);
    const e = dayjs(end);
    return unavailable.some((r) => {
        const rs = dayjs(r.startTime);
        const re = dayjs(r.endTime);
        return rs.isBefore(e) && re.isAfter(s);
    });
};

/** 4条件をまとめて判定 */
export const validateReservation = (params: { selectedDate: string; startTimeOnly: string; endTimeOnly: string; unavailableTimes: ReservationUnavailableTime[]; reservationUnitMinutes: number; minReservationMinutes: number; startIntervalMinutes: number }): { isValid: boolean; diffMinutes: number; errors: ReservationValidationErrors } => {
    const startDt = buildDateFromExtendedTime(params.selectedDate, params.startTimeOnly);
    const endDt = buildDateFromExtendedTime(params.selectedDate, params.endTimeOnly);

    if (!startDt || !endDt) {
        const errors: ReservationValidationErrors = {
            hasOverlap: false,
            unitNotDivisible: true,
            belowMin: true,
            invalidStartMinute: true,
        };
        return { isValid: false, diffMinutes: 0, errors };
    }

    const s = dayjs(startDt);
    const e = dayjs(endDt);
    const diffMinutes = e.diff(s, "minute");

    // ① 他予約と重なってる？
    const hasOverlap = hasOverlapUnavailable(startDt, endDt, params.unavailableTimes);

    // ② 予約単位で割り切れる？
    const unit = params.reservationUnitMinutes;
    const unitNotDivisible = !(diffMinutes > 0 && unit > 0 && diffMinutes % unit === 0);

    // ③ 最低利用時間を満たす？
    const belowMin = !(diffMinutes >= params.minReservationMinutes);

    // ④ 開始分が指定と一致する？
    const startMinute = s.minute();
    const invalidStartMinute = startMinute !== params.startIntervalMinutes;

    const errors: ReservationValidationErrors = {
        hasOverlap,
        unitNotDivisible,
        belowMin,
        invalidStartMinute,
    };

    const isValid = !Object.values(errors).some(Boolean);
    return { isValid, diffMinutes, errors };
};

export const parseExtendedTimeToDate = (ymd: string, hhmm: string) => {
    const [hh, mm] = hhmm.split(":");
    const totalMinutes = Number(hh) * 60 + Number(mm);
    return dayjs(ymd).startOf("day").add(totalMinutes, "minute").toDate();
};
