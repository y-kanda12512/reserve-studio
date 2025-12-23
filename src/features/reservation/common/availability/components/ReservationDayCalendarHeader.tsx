"use client";

import Image from "next/image";
import dayjs from "dayjs";
import { Dispatch, SetStateAction, useMemo, useRef } from "react";

type Props = {
    selectedDate: string;
    setSelectedDate: Dispatch<SetStateAction<string>>;
};

export const ReservationDayCalendarHeader = ({ selectedDate, setSelectedDate }: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const label = useMemo(() => {
        return dayjs(selectedDate).format("YYYY年M月D日");
    }, [selectedDate]);

    const openPicker = () => {
        const el = inputRef.current;
        if (!el) return;
        const anyEl = el;
        if (typeof anyEl.showPicker === "function") anyEl.showPicker();
        else el.click();
    };

    return (
        <div className="flex items-center justify-center gap-3 py-2">
            <button type="button" aria-label="前日" className="px-2 text-lg transition-opacity duration-300 hover:opacity-70" onClick={() => setSelectedDate((d) => dayjs(d).subtract(1, "day").format("YYYY-MM-DD"))}>
                ◀
            </button>

            <div className="flex items-center gap-3">
                <div className="text-lg font-semibold">{label}</div>

                <button type="button" aria-label="日付を選択" onClick={openPicker} className="p-1">
                    <Image src="/reservation/calendarIcon.png" alt="カレンダーアイコン" width={24} height={24} />
                </button>

                <input ref={inputRef} type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="sr-only" />
            </div>

            <button type="button" aria-label="翌日" className="px-2 text-lg transition-opacity duration-300 hover:opacity-70" onClick={() => setSelectedDate((d) => dayjs(d).add(1, "day").format("YYYY-MM-DD"))}>
                ▶
            </button>
        </div>
    );
};
