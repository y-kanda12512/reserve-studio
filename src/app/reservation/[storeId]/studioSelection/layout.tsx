"use client";

import { useStore } from "@/contexts/StoreContext";
import { useStudio } from "@/contexts/StudioContext";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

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
    const { currentStudio } = useStudio();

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
                <Swiper spaceBetween={30} slidesPerView={1} onSlideChange={() => console.log("slide change")} onSwiper={(swiper) => console.log(swiper)}>
                    <SwiperSlide>
                        <div style={{ background: "#eee", padding: "40px" }}>Slide 1</div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div style={{ background: "#ccc", padding: "40px" }}>Slide 2</div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div style={{ background: "#aaa", padding: "40px" }}>Slide 3</div>
                    </SwiperSlide>
                </Swiper>

                <div className="flex w-full pb-[24px] gap-x-[12px] items-center border-b border-lightGray4 md:gap-x-[40px] lg:pb-[40px]">
                    <div className="rounded-[6px] overflow-hidden">
                        <Image src="/common/studio1.png" alt="スタジオ画像" width={200} height={135} className="w-[120px] h-[81px] object-contain lg:w-[200px] lg:h-[135px] mx-auto" />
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
                        <div className="pc-hidden flex lg:hidden">
                            <div className="text-[11px] w-[44px]">部屋</div>
                            <div className="text-[12px] font-semibold">BASS ON TOP 池袋西口店 1 Studio</div>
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
                                <span className="text-[12px] font-semibold md:text-[18px]">¥5,940〜</span>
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
