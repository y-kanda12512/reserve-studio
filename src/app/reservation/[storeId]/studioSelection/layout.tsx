"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { getDate, getMonth, getWeekday } from "@/utils/dateUtils";
import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { ReservationStepsHeader } from "@/features/reservation/commons/components/ReservationStepsHeader";
import { usePathname } from "next/navigation";
import { StudioProvider, useStudio } from "@/features/reservation/studioSelection/contexts/StudioContext";

export default function ReservationContentLayout({ children }: { children: React.ReactNode }) {
    return (
        <StudioProvider>
            <ReservationContentBody>{children}</ReservationContentBody>
        </StudioProvider>
    );
}

function ReservationContentBody({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { currentStore } = useStore();
    const { studios, setStudioId, currentStudio } = useStudio();
    const { reservationData } = useReservation();

    const selectStudioButton = (studioId: string) => {
        setStudioId(studioId);
    };

    const hideHeaderRoutes = ["result", "thanks"];
    const headerHidden = hideHeaderRoutes.some((segment) => {
        return pathname.includes(segment);
    });

    return (
        <>
            {!headerHidden && (
                <>
                    <ReservationStepsHeader />
                    {pathname.includes("availability") ? (
                        studios?.length ? (
                            <Swiper
                                breakpoints={{
                                    0: { slidesPerView: 1 },
                                    480: { spaceBetween: 20, slidesPerView: 2 },
                                    1024: {
                                        spaceBetween: 14,
                                        allowTouchMove: false,
                                    },
                                }}
                                onSlideChange={() => console.log("slide change")}
                                onSwiper={(swiper) => console.log(swiper)}
                            >
                                {studios?.map((studio, index) => (
                                    <SwiperSlide key={studio.id}>
                                        <button type="button" className={"w-full h-full rounded-[12px] overflow-hidden bg-no-repeat bg-center bg-cover relative" + (currentStudio?.id == studio.id) ? "border-[7px] border-studioSelectBorder" : ""} style={{ backgroundImage: `url(${studio.imageUrlFirst})` }} onClick={() => selectStudioButton(studio.id)}>
                                            <p className="flex flex-wrap items-center justify-center gap-x-3 w-full p-3 absolute top-1/2 left-0 -translate-y-1/2 text-center bg-[rgba(29,29,29,0.6)] text-white">
                                                <span className="block text-center text-[22px] font-bold lg:text-[24px]">{index + 1}st</span>
                                                <span className="block text-center text-[13px] lg:text-[16px]">{studio.area}帖</span>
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

                    <div className="flex w-full mt-[24px] pb-[24px] gap-x-[12px] items-center border-b border-lightGray4 max-w-[800px] mx-auto mb-[24px] md:gap-x-[40px] lg:pb-[40px] lg:mt-[40px] lg:mb-[40px]">
                        <div className="rounded-[6px] overflow-hidden">{/* <Image src={`${currentStudio?.imageUrlFirst}`} alt="スタジオ画像" width={200} height={135} className="w-[120px] h-[81px] object-contain lg:w-[200px] lg:h-[135px] mx-auto" /> */}</div>
                        <div className="flex flex-col gap-y-[14px]">
                            <div className="sp-hidden hidden gap-y-[10px] lg:flex lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">店名</div>
                                <div className="text-[12px] font-semibold md:text-[16px]">{currentStore?.name}</div>
                            </div>
                            <div className="sp-hidden hidden gap-y-[10px] lg:flex lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">部屋</div>
                                <div className="text-[12px] font-semibold md:text-[14px]">{currentStudio?.name}</div>
                            </div>
                            <div className="flex flex-col gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">利用日時</div>
                                <div className="text-[12px] font-semibold text-accent">
                                    <span className="text-[12px] font-semibold">
                                        {getMonth(reservationData.selectedDate)}/{getDate(reservationData.selectedDate)}({getWeekday(reservationData.selectedDate)})
                                    </span>
                                    <span>{reservationData.reservationStartTime}</span>〜<span>{reservationData.reservationEndTime}</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-y-[10px] lg:flex-row lg:items-center lg:gap-x-[14px]">
                                <div className="text-[11px] w-[44px]">料金</div>
                                <div>
                                    <span className="text-[12px] font-semibold md:text-[18px]">¥{currentStudio?.amount ? currentStudio.amount.toLocaleString() : "0"}〜</span>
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
