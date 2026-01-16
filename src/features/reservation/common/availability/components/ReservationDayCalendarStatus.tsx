"use client";

import Image from "next/image";

export const ReservationDayCalendarStatuses = () => {
    return (
        <div className="mb-4 mx-auto grid grid-cols-3 gap-x-2 gap-y-2 lg:flex lg:flex-wrap lg:items-center lg:gap-x-12">
            <div className="flex items-center gap-x-1">
                <Image src="/reservation/dayCalendarStartable.png" alt="dayCalendarStartable" width={24} height={24} className="" />
                <span className="text-xs font-semibold text-darkGray2">予約開始可能時間</span>
            </div>
            <div className="flex items-center gap-x-1">
                <Image src="/reservation/dayCalendarNotStartable.png" alt="dayCalendarNotStartable" width={24} height={24} />
                <span className="text-xs font-semibold text-darkGray2">予約可能</span>
            </div>
            <div className="flex items-center gap-x-1">
                <Image src="/reservation/dayCalendarUnavailable.png" alt="dayCalendarUnavailable" width={24} height={24} />
                <span className="text-xs font-semibold text-darkGray2">予約不可</span>
            </div>
            <div className="flex items-center gap-x-1">
                <Image src="/reservation/dayCalendarOutside.png" alt="dayCalendarOutside" width={12} height={12} />
                <span className="text-xs font-semibold text-darkGray2">営業時間外</span>
            </div>
            <div className="flex items-center gap-x-1">
                <Image src="/reservation/phoneIcon.png" alt="tel" width={20} height={20} />
                <span className="text-xs font-semibold text-darkGray2">TEL</span>
            </div>
        </div>
    );
};
