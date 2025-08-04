import { Button } from "@/components/elements/button";
import { DismissibleModal } from "@/components/elements/modal/DismissibleModal";
import { getWeekday } from "@/utils/dateUtils";
import dayjs from "dayjs";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Props = {
    reservationId: string;
    reservationNumber: string;
    storeId: string;
    startTime: string;
    endTime: string;
    participantCount: number;
    totalAmount: number;
    paymentMethodCode: string;
    storeName: string;
    storePhone: string;
    roomName: string;
    roomImageUrl: string;
    prefectureName: string;
    areaName: string;
    isInactive: boolean;
};

export const ReservationCard = ({ reservationId, reservationNumber, storeId, startTime, endTime, participantCount, totalAmount, paymentMethodCode, storeName, storePhone, roomName, roomImageUrl, prefectureName, areaName, isInactive }: Props) => {
    const reservationDateOnly = startTime.split("T")[0];
    const weekDay = getWeekday(reservationDateOnly);
    const [year, month, day] = reservationDateOnly.split("-");
    const startTimeOnly = startTime.split("T")[1].slice(0, 5);
    const endTimeOnly = endTime.split("T")[1].slice(0, 5);
    const router = useRouter();
    const [reservationDateTime, setReservationDateTime] = useState<Date>();
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

    useEffect(() => {
        setReservationDateTime(new Date(startTime));
    }, [startTime]);

    const handleCancelClick = () => {
        if (reservationDateTime && dayjs().isBefore(dayjs(reservationDateTime).subtract(7, "day"))) {
            router.push(`/mypage/reservations/detail/${reservationId}/cancel`);
        } else {
            setIsCancelModalOpen(true);
        }
    };

    const handleDetailButton = () => {
        router.push(`/mypage/reservations/detail/${reservationId}`);
    };

    return (
        <>
            <div className="flex items-start justify-between flex-col lg:flex-row lg:gap-x-[30px]">
                <Image src={roomImageUrl ?? "/common/noImage.png"} alt="スタジオ画像" width={180} height={120} className="w-full h-full rounded-[6px] object-cover lg:w-[180px] lg:h-[120px] shrink-0" />
                <div className="w-full mt-6 lg:flex-grow lg:mt-0">
                    <div className="border border-lightGray4">
                        <div className="flex justify-between flex-col lg:flex-row">
                            <div className="flex items-center py-3 px-2 lg:w-1/2 lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">予約番号</div>
                                <div className="w-full flex justify-between items-center text-sm">{reservationNumber}</div>
                            </div>
                            <div className="flex items-center border-t border-lightGray4 py-3 px-2 lg:border-l lg:border-t-0 lg:w-1/2 lg:p-[14px] lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">エリア</div>
                                <div className="w-full flex justify-between items-center text-sm">
                                    {prefectureName}/{areaName}
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between border-t border-lightGray4">
                            <div className="flex items-center py-3 px-2 flex-grow lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">予約日時</div>
                                <div className="w-full flex justify-between items-center text-sm">
                                    <div className="font-semibold">
                                        {year}年{month}/{day}({weekDay})
                                        <span className="inline-block">
                                            {startTimeOnly} 〜 {endTimeOnly}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between border-t border-lightGray4">
                            <div className="flex items-center py-3 px-2 flex-grow lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">
                                    <a href={`/detail/store/${storeId}`}>店舗名</a>
                                </div>
                                <div className="w-full flex justify-between items-center text-sm">
                                    <div className="flex items-center justify-between gap-x-[20px] w-full">
                                        <a href="" className="text-accent font-semibold transition-opacity duration-300 ease hover:opacity-70">
                                            {storeName}
                                        </a>
                                        <div>{storePhone}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between border-t border-lightGray4">
                            <div className="flex items-center py-3 px-2 lg:w-1/2 lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">予約内容</div>
                                <div className="w-full flex justify-between items-center text-sm">{roomName}</div>
                            </div>
                            <div className="py-3 px-2 border-l border-lightGray4 flex items-center lg:w-1/2 lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">人数</div>
                                <div className="w-full flex justify-between items-center text-sm">{participantCount}名</div>
                            </div>
                        </div>
                        <div className="flex justify-between border-t border-lightGray4 flex-col lg:flex-row">
                            <div className="flex items-center py-3 px-2 lg:w-1/2 lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">支払金額</div>
                                <div className="w-full flex justify-between items-center text-sm">
                                    <div className="flex items-center gap-1">
                                        <span className="text-[18px] font-semibold">¥{totalAmount}</span>
                                        <span className="text-xs font-light">(税込)</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center py-3 px-2 border-t border-lightGray4 lg:w-1/2 lg:border-t-0 lg:border-l lg:border-lightGray4 lg:p-[14px]">
                                <div className="w-[80px] flex-shrink-0 text-darkGray2 text-sm font-light">決済方法</div>
                                <div className="w-full flex justify-between items-center text-sm">{paymentMethodCode === "web_card" ? "オンラインカード決済" : "現地決済"}</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between flex-col mt-4 lg:flex-row lg:mt-6">
                        <div className="w-full lg:w-[48.627%]">
                            <Button onClick={handleDetailButton}>詳細を見る</Button>
                        </div>
                        <div className={`w-full lg:w-[48.627%] mt-4 lg:mt-0 ${isInactive ? "hidden" : ""}`}>
                            <Button intent="cancel" onClick={handleCancelClick}>
                                予約の取り消し
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
            <DismissibleModal isOpen={isCancelModalOpen} onClose={() => setIsCancelModalOpen(false)}>
                <div className="text-center">
                    <p className="leading-relaxed">
                        ご予約の開始時刻が近いため、Webサイトからのキャンセルはできません。
                        <br />
                        お手数ですが直接店舗までお電話ください。
                    </p>
                    <p className="mt-2 font-bold text-lg">
                        {storeName} {roomName}
                    </p>
                    <a href={`tel:${storePhone}`} className="inline-block mt-2 text-accent underline transition-opacity duration-300 ease hover:opacity-70">
                        {storePhone}
                    </a>
                    <div className="mt-2">
                        <Button intent="cancel" onClick={() => setIsCancelModalOpen(false)}>
                            閉じる
                        </Button>
                    </div>
                </div>
            </DismissibleModal>
        </>
    );
};
