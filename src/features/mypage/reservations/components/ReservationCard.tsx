import { Button } from "@/components/elements/button";
import { getWeekday } from "@/utils/dateUtils";
import Image from "next/image";
import { useRouter } from "next/navigation";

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

    const handleDetailButton = () => {
        router.push(`/mypage/reservations/detail/${reservationId}`);
    };

    const handleReservationPatch = async () => {
        try {
            // const idToken = await getIdToken();
            const answer = window.confirm("予約を削除しますか？");

            // リクエストもしくはpatchにするかは未定
            if (answer) {
                //     if (idToken) {
                //     }
                // } else {
                //     return;
            }
        } catch (error: unknown) {
            console.error("予約のキャンセルに失敗しました:", error);
            alert(error instanceof Error ? `キャンセルできませんでした。\n${error.message}` : "キャンセルに失敗しました。");
        }
    };

    return (
        <div className="flex items-start justify-between flex-col lg:flex-row lg:gap-x-[30px]">
            <Image src={roomImageUrl ?? "/common/noImage.png"} alt="スタジオ画像" width={180} height={120} className="w-full h-full rounded-[6px] object-cover lg:w-[180px] lg:h-[120px]" />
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
                        <Button intent="cancel" onClick={handleReservationPatch}>
                            予約の取り消し
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
