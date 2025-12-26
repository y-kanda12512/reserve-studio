"use client";

import Image from "next/image";
import dayjs from "dayjs";
import { Dispatch, SetStateAction, useMemo, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { ja } from "date-fns/locale";

type Props = {
    selectedDate: string;
    setSelectedDate: Dispatch<SetStateAction<string>>;
};

export const ReservationDayCalendarHeader = ({ selectedDate, setSelectedDate }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const today = useMemo(() => dayjs().startOf("day"), []);
    const startMonth = useMemo(() => today.toDate(), [today]);
    const endMonth = useMemo(() => today.add(12, "month").endOf("month").toDate(), [today]);
    const endDay = useMemo(() => dayjs(endMonth).startOf("day"), [endMonth]);
    const disabledDays = useMemo(() => ({ before: today.toDate() }), [today]);
    const defaultMonth = useMemo(() => dayjs(selectedDate).toDate(), [selectedDate]);

    const isPrevDisabled = useMemo(() => {
        const prev = dayjs(selectedDate).subtract(1, "day").startOf("day");
        return prev.isBefore(today);
    }, [selectedDate, today]);

    const isNextDisabled = useMemo(() => {
        const next = dayjs(selectedDate).add(1, "day").startOf("day");
        return next.isAfter(endDay);
    }, [selectedDate, endDay]);

    const label = useMemo(() => {
        return dayjs(selectedDate).format("YYYY年M月D日");
    }, [selectedDate]);

    const selected = useMemo(() => dayjs(selectedDate, "YYYY-MM-DD").toDate(), [selectedDate]);

    const handlePick = (date: Date | undefined) => {
        if (!date) return;
        setSelectedDate(dayjs(date).format("YYYY-MM-DD"));
        setIsOpen(false);
    };

    return (
        <div className="flex items-center justify-center gap-3 py-2">
            <button
                type="button"
                aria-label="前日"
                disabled={isPrevDisabled}
                className={`px-2 text-lg transition-opacity duration-300 hover:opacity-70 ${isPrevDisabled ? "opacity-40 cursor-not-allowed hover:opacity-40" : ""}`}
                onClick={() => {
                    setSelectedDate((d) => dayjs(d).subtract(1, "day").format("YYYY-MM-DD"));
                }}
            >
                ◀
            </button>

            <div className="flex items-center gap-3">
                <div className="text-lg font-semibold">{label}</div>

                <button type="button" aria-label="日付を選択" onClick={() => setIsOpen(true)} className="p-1">
                    <Image src="/reservation/calendarIcon.png" alt="カレンダーアイコン" width={24} height={24} />
                </button>
            </div>

            <button
                type="button"
                aria-label="翌日"
                disabled={isNextDisabled}
                className={`px-2 text-lg transition-opacity duration-300 hover:opacity-70 ${isNextDisabled ? "opacity-40 cursor-not-allowed hover:opacity-70" : ""}`}
                onClick={() => {
                    setSelectedDate((d) => dayjs(d).add(1, "day").format("YYYY-MM-DD"));
                }}
            >
                ▶
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center" role="dialog" aria-modal="true" aria-label="日付選択モーダル">
                    <button type="button" className="absolute inset-0 bg-black/60" aria-label="閉じる" onClick={() => setIsOpen(false)} />
                    <div className="relative z-[1000] w-[min(92vw,360px)] rounded-xl bg-white p-4 shadow-lg">
                        <div className="mb-2 flex items-center justify-between">
                            <div className="text-sm font-semibold">日付を選択</div>
                            <button type="button" className="rounded px-2 py-1 text-sm hover:bg-gray-100" onClick={() => setIsOpen(false)}>
                                ✕
                            </button>
                        </div>
                        <DayPicker mode="single" selected={selected} onSelect={handlePick} weekStartsOn={0} locale={ja} captionLayout="dropdown" startMonth={startMonth} endMonth={endMonth} disabled={disabledDays} defaultMonth={defaultMonth} />
                    </div>
                </div>
            )}
        </div>
    );
};
