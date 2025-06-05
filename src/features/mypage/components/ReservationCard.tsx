import { Button } from "@/components/elements/button/Button";
import Image from "next/image";

export const ReservationCard = () => {
    return (
        <div className="flex items-start justify-between gap-x-[30px] flex-col lg:flex-row">
            <Image src="/common/studio1.png" alt="スタジオ画像" width={300} height={200} className="w-full h-full rounded-[6px] object-cover lg:w-[300px] lg:h-[200px]" />
            <div className="w-full mt-6 lg:flex-grow">
                <div className="flex justify-between border-t border-lightGray4 flex-col lg:flex-row">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約番号</div>
                        <div className="w-full flex justify-between items-center text-sm">SBY007617</div>
                    </div>
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">エリア</div>
                        <div className="w-full flex justify-between items-center text-sm">東京都/西池袋</div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約日時</div>
                        <div className="w-full flex justify-between items-center text-sm">
                            <div className="font-semibold">2024年11/11(月) 18:00 〜 22:00</div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">店舗名</div>
                        <div className="w-full flex justify-between items-center text-sm">
                            <div className="flex items-center justify-between gap-x-[20px] w-full">
                                <a href="" className="text-accent font-semibold transition-opacity duration-300 ease hover:opacity-70">
                                    BASS ON TOP 池袋西口店
                                </a>
                                <div>03-5992-7720</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約内容</div>
                        <div className="w-full flex justify-between items-center text-sm">1 Studio</div>
                    </div>
                    <div className="w-1/2 p-[14px] border-l border-lightGray4 flex items-center gap-x-[12px]">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">人数</div>
                        <div className="w-full flex justify-between items-center text-sm">4名</div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4 flex-col lg:flex-row">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">支払金額</div>
                        <div className="w-full flex justify-between items-center text-sm">
                            <div className="flex items-center gap-1">
                                <span className="text-[18px] font-semibold">¥3,420</span>
                                <span className="text-xs font-light">(税込)</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between border-t border-lightGray4 items-center pt-[14px] pr-[14px] pb-[14px] pl-0">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">決済方法</div>
                        <div className="w-full flex justify-between items-center text-sm">オンラインカード決済</div>
                    </div>
                </div>
                <div className="flex justify-between flex-col border-t border-lightGray4 mt-4 lg:flex-row lg:mt-6">
                    <div className="w-full lg:w-[48.627%]">
                        <Button>詳細を見る</Button>
                    </div>
                    <div className="w-full lg:w-[48.627%] mt-4 lg:mt-0">
                        <Button intent="confirm">予約の取り消し</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
