"use client";

import { RoomReservationInfo } from "@/features/entries/room/types";
import { StoreReservationInfo } from "@/features/entries/store/types";
import { getDay, getMonth, getWeekday } from "@/utils/dateUtils";
import Image from "next/image";
import { ReservationData } from "../types/reservationData";

type Props = {
    headerHidden: boolean;
    currentStore: StoreReservationInfo | null;
    currentRoom: RoomReservationInfo | null;
    reservationData: ReservationData;
};

export const ReservationDetailHeader = ({ headerHidden, currentStore, currentRoom, reservationData }: Props) => {
    return (
        <>
            {!headerHidden && (
                <div className="flex w-full mt-[24px] pb-[24px] gap-x-[12px] border-b border-lightGray4 max-w-[800px] mx-auto mb-[24px] md:gap-x-[40px] lg:pb-[40px] lg:mt-[40px] lg:mb-[40px] lg:items-center">
                    <div className="rounded-[6px] overflow-hidden">
                        <Image src={currentRoom?.imageUrl1 ?? "/common/noImage.png"} alt="スタジオ画像" width={200} height={135} className="w-[120px] h-[81px] object-cover lg:w-[200px] lg:h-[135px] mx-auto" />
                    </div>
                    <div className="flex flex-col gap-y-[4px] lg:gap-y-[14px]">
                        <div className="sp-hidden hidden gap-y-[10px] lg:flex lg:flex-row lg:items-center lg:gap-x-[14px]">
                            <div className="text-[11px] lg:w-[100px]">店名</div>
                            <div className="text-[12px] font-semibold md:text-[16px]">{currentStore?.name}</div>
                        </div>
                        <div className="gap-y-[10px] lg:flex lg:flex-row lg:items-center lg:gap-x-[14px]">
                            <div className="text-[11px] lg:w-[100px]">部屋</div>
                            <div className="text-[12px] font-semibold md:text-[14px]">{currentRoom?.name}</div>
                        </div>
                        <div className="flex flex-col lg:gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                            <div className="text-[11px] lg:w-[100px]">利用日時</div>
                            <div className="flex flex-row gap-x-2 text-[12px] font-semibold text-accent">
                                <span className="text-[12px] font-semibold">
                                    {reservationData.selectedDate ? (
                                        <>
                                            {getMonth(reservationData.selectedDate)}/{getDay(reservationData.selectedDate)}({getWeekday(reservationData.selectedDate)})
                                        </>
                                    ) : (
                                        <></>
                                    )}
                                </span>
                                <div>
                                    <span>{reservationData.startTimeOnly && reservationData.startTimeOnly}</span>〜<span>{reservationData.endTimeOnly && reservationData.endTimeOnly}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col lg:gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                            <div className="text-[11px] lg:w-[100px]">料金</div>
                            <div>
                                <span className="text-[12px] font-semibold md:text-[18px]">¥{(currentRoom?.baseHourlyRate ?? 0).toLocaleString()}〜</span>
                                <span className="text-[12px]">/時間</span>
                            </div>
                        </div>
                        <div className="flex flex-col lg:gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                            <div className="text-[12px] font-semibold md:text-[14px]">{currentRoom?.catchText}</div>
                        </div>
                        <div className="flex flex-col lg:gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                            <div className="text-[12px] font-semibold md:text-[14px]">{currentRoom?.description}</div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
