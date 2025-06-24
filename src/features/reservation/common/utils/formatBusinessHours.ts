import { BusinessHours } from "@/features/entries/store/types";

const weekdayMap: Record<string, string> = {
    mon: "月",
    tue: "火",
    wed: "水",
    thu: "木",
    fri: "金",
    sat: "土",
    sun: "日",
    holiday: "祝",
};

const weekdayOrder = ["月", "火", "水", "木", "金", "土", "日", "祝"];

const convertTime = (decimal: number): string => {
    const hour = Math.floor(decimal);
    const minute = (decimal % 1) * 60;
    const hh = hour >= 24 ? `翌${hour - 24}` : `${hour}`;
    const mm = minute === 0 ? "00" : `${minute}`.padStart(2, "0");
    return `${hh}:${mm}`;
};

export const formatBusinessHours = (
    businessHours: BusinessHours[],
    closedDays: string
) => {
    const weekdayHours = businessHours.find(
        (h) => h.weekdayType === "weekday" && !h.isClosed);
    const weekendHours = businessHours.find(
        (h) => h.weekdayType === "weekend_holiday" && !h.isClosed);
    const formatLine = (
        hours: BusinessHours | undefined,
        delimiter: string
    ): string => {
        if (!hours || !hours.daysOfWeek || hours.isClosed) return "";

        const days = hours.daysOfWeek
            .split(",")
            .map((d) => weekdayMap[d.trim().toLowerCase()])
            .sort((a, b) => weekdayOrder.indexOf(a) - weekdayOrder.indexOf(b));

        const timeRange = `${convertTime(hours.startTime)}～${convertTime(hours.endTime)}`;
        return `${days.join("、")}${delimiter}${timeRange}`;
    };

    const weekdayLine = formatLine(weekdayHours, "：");
    const weekendLine = formatLine(weekendHours, "： ");

    const closedDayList = closedDays
        ? closedDays
        .split(",")
        .map((day) => weekdayMap[day.trim().toLowerCase()])
        .sort((a, b) => weekdayOrder.indexOf(a) - weekdayOrder.indexOf(b))
    : [];

    const closedLabel =
        closedDayList.length > 0 ? `定休日：${closedDayList.join("・")}` : "";

    return [weekdayLine, weekendLine, closedLabel].filter(Boolean).join("\n");
};
