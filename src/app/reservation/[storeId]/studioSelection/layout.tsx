"use client";

import { useStore } from "@/contexts/StoreContext";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { useStudio } from "@/contexts/StudioContext";

const steps = [
    { key: "availability", label: "予約内容" },
    { key: "options", label: "オプション設定" },
    { key: "payment", label: "支払情報" },
    { key: "result", label: "最終確認" },
    { key: "thanks", label: "予約完了" },
];

const pageTitleMap: Record<string, string> = {
    availability: "スタジオ空き状況",
    options: "オプション選択",
    payment: "お支払い選択",
    result: "お支払い",
    thanks: "お支払い完了",
};

export default function ReservationContentLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const currentStep = steps.find((step) => pathname.includes(step.key));
    const pageTitle = currentStep ? pageTitleMap[currentStep.key] : "";
    const { currentStore } = useStore();
    const { studios, setStudioId, currentStudio, setCurrentStudio } = useStudio();

    const selectStudioButton = (studioId: string) => {
        setStudioId(studioId);
    };

    return (
        <div className="pb-[60px] lg:pb-[100px]">
            <h1 className="font-bold text-center lg:text-[28px]">{pageTitle}</h1>
            <div className="flex justify-between gap-x-[10px] max-w-[777px] mx-auto mt-[16px] lg:gap-x-[14px]">
                {steps.map((step) => (
                    <div key={step.key} className="w-[calc((144/777)*100%)]">
                        <div className={`h-2 ${pathname.includes(step.key) ? "bg-accent" : "bg-lightGray2"}`}></div>
                        <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">{step.label}</p>
                    </div>
                ))}
            </div>

            <div className="w-full">
                {pathname.includes("availability") ? (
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
                            <SwiperSlide key={studio.id || index}>
                                <button type="button" className="w-full h-full rounded-[12px] overflow-hidden bg-no-repeat bg-center bg-cover relative" style={{ backgroundImage: `url(${studio.imageUrlFirst})` }} onClick={() => selectStudioButton((index + 1).toString())}>
                                    <p className="flex flex-wrap items-center justify-center gap-x-3 w-full p-3 absolute top-1/2 left-0 -translate-y-1/2 text-center bg-[rgba(29,29,29,0.6)] text-white">
                                        <span className="block text-center text-[22px] font-bold lg:text-[24px]">{index + 1}st</span>
                                        <span className="block text-center text-[13px] lg:text-[16px]">{studio.area}帖</span>
                                    </p>
                                </button>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <div>スタジオが存在しません。</div>
                )}

                <div className="flex w-full pb-[24px] gap-x-[12px] items-center border-b border-lightGray4 md:gap-x-[40px] lg:pb-[40px]">
                    <div className="rounded-[6px] overflow-hidden">
                        <Image src={`${currentStudio?.imageUrlFirst}`} alt="スタジオ画像" width={200} height={135} className="w-[120px] h-[81px] object-contain lg:w-[200px] lg:h-[135px] mx-auto" />
                    </div>
                    <div className="flex flex-col gap-y-[14px]">
                        <div className="sp-hidden hidden lg:flex lg:flex-row lg:items-center">
                            <div className="text-[11px] w-[44px]">店名</div>
                            <div className="text-[12px] font-semibold md:text-[16px]">{currentStore?.name}</div>
                        </div>
                        <div className="sp-hidden hidden lg:flex lg:flex-row lg:items-center">
                            <div className="text-[11px] w-[44px]">部屋</div>
                            <div className="text-[12px] font-semibold md:text-[14px]">{currentStudio?.name}</div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center">
                            <div className="text-[11px] w-[44px]">利用日時</div>
                            <div className="text-[12px] font-semibold text-accent">
                                <span className="text-[12px] font-semibold">11/11(月)</span>
                                <span>18:00</span>〜<span>22:00</span>
                            </div>
                        </div>
                        <div className="flex flex-col lg:flex-row lg:items-center">
                            <div className="text-[11px] w-[44px]">料金</div>
                            <div>
                                <span className="text-[12px] font-semibold md:text-[18px]">¥{currentStudio?.amount ? currentStudio.amount.toLocaleString() : "0"}〜</span>
                                <span className="text-[12px]">/時間</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {children}
        </div>
    );
}
