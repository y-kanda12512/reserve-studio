"use client";

import Image from "next/image";
import { getDate, getMonth, getWeekday } from "@/utils/dateUtils";
import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { ReservationStepsHeader } from "@/features/reservation/commons/components/ReservationStepsHeader";
import { usePathname } from "next/navigation";
import { RoomProvider, useRoom } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { formatDateToShortTimeString } from "@/features/reservation/commons/utils/timeZoneFunctions";

export default function ReservationContentLayout({ children }: { children: React.ReactNode }) {
    return (
        <RoomProvider>
            <ReservationContentBody>{children}</ReservationContentBody>
        </RoomProvider>
    );
}

function ReservationContentBody({ children }: { children: React.ReactNode }) {
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();
    const { reservationData } = useReservation();
    const pathname = usePathname();
    const hideHeaderRoutes = ["result", "thanks"];
    const headerHidden = hideHeaderRoutes.some((segment) => {
        return pathname.includes(segment);
    });

    console.log("currentRoomの値", currentRoom);

    return (
        <>
            {!headerHidden && (
                <>
                    <ReservationStepsHeader />
                    <div className="flex w-full mt-[24px] pb-[24px] gap-x-[12px] border-b border-lightGray4 max-w-[800px] mx-auto mb-[24px] md:gap-x-[40px] lg:pb-[40px] lg:mt-[40px] lg:mb-[40px] lg:items-center">
                        <div className="rounded-[6px] overflow-hidden">
                            <Image src={currentRoom?.imageUrl1 ?? "/common/studio1.png"} alt="スタジオ画像" width={200} height={135} className="w-[120px] h-[81px] object-cover lg:w-[200px] lg:h-[135px] mx-auto" />
                        </div>
                        <div className="flex flex-col gap-y-[4px] lg:gap-y-[14px]">
                            <div className="sp-hidden hidden gap-y-[10px] lg:flex lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">店名</div>
                                <div className="text-[12px] font-semibold md:text-[16px]">{currentStore?.name}</div>
                            </div>
                            <div className="gap-y-[10px] lg:flex lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">部屋</div>
                                <div className="text-[12px] font-semibold md:text-[14px]">{currentRoom?.name}</div>
                            </div>
                            <div className="flex flex-col lg:gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">利用日時</div>
                                <div className="flex flex-row gap-x-2 text-[12px] font-semibold text-accent">
                                    <span className="text-[12px] font-semibold">
                                        {reservationData.selectedDate ? (
                                            <>
                                                {getMonth(reservationData.selectedDate)}/{getDate(reservationData.selectedDate)}({getWeekday(reservationData.selectedDate)})
                                            </>
                                        ) : (
                                            <></>
                                        )}
                                    </span>
                                    <div>
                                        <span>{reservationData.startTime && formatDateToShortTimeString(reservationData.startTime)}</span>〜<span>{reservationData.endTime && formatDateToShortTimeString(reservationData.endTime)}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col lg:gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">料金</div>
                                <div>
                                    <span className="text-[12px] font-semibold md:text-[18px]">¥{currentRoom?.baseHourlyRate ? currentRoom.baseHourlyRate.toLocaleString() : "0"}〜</span>
                                    <span className="text-[12px]">/時間</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
            {children}
        </>
    );
}
