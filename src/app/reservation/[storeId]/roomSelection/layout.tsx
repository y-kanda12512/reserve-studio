"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { getDate, getMonth, getWeekday } from "@/utils/dateUtils";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";
import { ReservationStepsHeader } from "@/features/reservation/common/components/ReservationStepsHeader";
import { usePathname } from "next/navigation";
import { RoomProvider, useRoom } from "@/features/reservation/roomSelection/contexts/RoomContext";
import { useEffect, useState } from "react";

export default function ReservationContentLayout({ children }: { children: React.ReactNode }) {
    return (
        <RoomProvider>
            <ReservationContentBody>{children}</ReservationContentBody>
        </RoomProvider>
    );
}

function ReservationContentBody({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { currentStore } = useStore();
    const { rooms, currentRoom, setCurrentRoom } = useRoom();
    const { reservationData, setReservationData } = useReservation();
    const [roomId, setRoomId] = useState<string>("");

    const selectRoomButton = (roomId: string) => {
        setRoomId(roomId);
        setReservationData({ startTime: "", startTimeOnly: "", endTime: "", endTimeOnly: "", participantCount: 1, baseTotalAmount: 0, packName: null, packId: "", regularAmount: 0 });
    };

    const hideHeaderRoutes = ["result", "thanks"];
    const headerHidden = hideHeaderRoutes.some((segment) => {
        return pathname.includes(segment);
    });

    useEffect(() => {
        if (!rooms) return;
        const found = rooms.find((room) => room.id === roomId);

        setCurrentRoom(found ?? null);
    }, [rooms, roomId]);

    useEffect(() => {
        if (!rooms) return;
        setCurrentRoom(rooms[0]);
    }, [rooms]);

    return (
        <>
            {!headerHidden && (
                <>
                    <ReservationStepsHeader />
                    {pathname.includes("availability") ? (
                        rooms?.length ? (
                            <Swiper
                                className="mt-[32px] lg:mt-[50px]"
                                modules={[Navigation]}
                                navigation
                                breakpoints={{
                                    0: { slidesPerView: 1 },
                                    480: {
                                        slidesPerView: 2,
                                        spaceBetween: 20,
                                    },
                                    1024: {
                                        slidesPerView: 4,
                                        spaceBetween: 14,
                                    },
                                }}
                                onSwiper={(swiper) => {
                                    console.log("現在のインデックス:", swiper.activeIndex);
                                }}
                                onSlideChange={(swiper) => {
                                    console.log("スライド変更:", swiper.activeIndex);

                                    // スマホ表示の時、スタジオは1画面なので表示したタイミングでcurrentRoomがセットされる
                                    if (window.innerWidth <= 479) {
                                        setRoomId(rooms[swiper.activeIndex].id);
                                    }
                                }}
                            >
                                {rooms?.map((room, index) => (
                                    <SwiperSlide key={room.id}>
                                        <button type="button" className={"w-full h-full py-20 rounded-[12px] overflow-hidden bg-no-repeat bg-center bg-cover relative" + (currentRoom?.id == room.id ? " ring-[7px] ring-roomSelectBorder ring-inset" : "")} style={{ backgroundImage: `url(${room.imageUrl1})` }} onClick={() => selectRoomButton(room.id)}>
                                            <p className="flex flex-wrap items-center justify-center gap-x-3 w-full absolute top-1/2 left-0 transform -translate-y-1/2 text-center bg-[rgba(29,29,29,0.6)] text-white">
                                                <span className="block text-center text-[22px] font-bold lg:text-[24px]">{index + 1}st</span>
                                                <span className="block text-center text-[13px] lg:text-[16px]">{room.fllorArea}帖</span>
                                            </p>
                                        </button>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                        ) : (
                            <></>
                        )
                    ) : (
                        <></>
                    )}

                    <div className="flex w-full mt-[24px] pb-[24px] gap-x-[12px] border-b border-lightGray4 max-w-[800px] mx-auto mb-[24px] md:gap-x-[40px] lg:pb-[40px] lg:mt-[40px] lg:mb-[40px] lg:items-center">
                        <div className="h-fit rounded-[6px] overflow-hidden">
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
                                        <span>{reservationData.startTimeOnly && reservationData.startTimeOnly !== "--:--" && reservationData.startTimeOnly}</span>〜<span>{reservationData.endTimeOnly && reservationData.endTimeOnly !== "--:--" && reservationData.endTimeOnly}</span>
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
