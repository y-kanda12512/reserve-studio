import { Button } from "@/components/elements/button/Button";
import { PaymentMethod } from "@/constants/paymentMethod";
import Image from "next/image";

type Props = {
    reservationId: string;
    imageUrl: string;
    area: string;
    reservationDate: string;
    storeName: string;
    storePhoneNumber: string;
    roomName: string;
    participantCount: number;
    totalAmount: number;
    paymentMethod: string;
};

export const ReservationCard = ({ reservationId, imageUrl, area, reservationDate, storeName, storePhoneNumber, roomName, participantCount, totalAmount, paymentMethod }: Props) => {
    return (
        <div className="flex items-start justify-between gap-x-[30px] flex-col lg:flex-row">
            <Image src={imageUrl ?? "/common/studio1.png"} alt="スタジオ画像" width={300} height={200} className="w-full h-full rounded-[6px] object-cover lg:w-[300px] lg:h-[200px]" />
            <div className="w-full mt-6 lg:flex-grow">
                <div className="flex justify-between border-t border-lightGray4 flex-col lg:flex-row">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約番号</div>
                        <div className="w-full flex justify-between items-center text-sm">{reservationId}</div>
                    </div>
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">エリア</div>
                        <div className="w-full flex justify-between items-center text-sm">{area}</div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約日時</div>
                        <div className="w-full flex justify-between items-center text-sm">
                            <div className="font-semibold">{reservationDate}</div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">店舗名</div>
                        <div className="w-full flex justify-between items-center text-sm">
                            <div className="flex items-center justify-between gap-x-[20px] w-full">
                                <a href="" className="text-accent font-semibold transition-opacity duration-300 ease hover:opacity-70">
                                    {storeName}
                                </a>
                                <div>{storePhoneNumber}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約内容</div>
                        <div className="w-full flex justify-between items-center text-sm">{roomName}</div>
                    </div>
                    <div className="w-1/2 p-[14px] border-l border-lightGray4 flex items-center gap-x-[12px]">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">人数</div>
                        <div className="w-full flex justify-between items-center text-sm">{participantCount}名</div>
                    </div>
                </div>
                <div className="flex justify-between border-t border-lightGray4 flex-col lg:flex-row">
                    <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">支払金額</div>
                        <div className="w-full flex justify-between items-center text-sm">
                            <div className="flex items-center gap-1">
                                <span className="text-[18px] font-semibold">¥{totalAmount}</span>
                                <span className="text-xs font-light">(税込)</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-between border-t border-lightGray4 items-center pt-[14px] pr-[14px] pb-[14px] pl-0">
                        <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">決済方法</div>
                        <div className="w-full flex justify-between items-center text-sm">{paymentMethod === PaymentMethod.RegisteredCreditDebitCard || paymentMethod === PaymentMethod.NewCreditCard ? "オンラインカード決済" : "現地決済"}</div>
                    </div>
                </div>
                <div className="flex justify-between flex-col border-t border-lightGray4 mt-4 lg:flex-row lg:mt-6">
                    <div className="w-full lg:w-[48.627%]">
                        <Button>詳細を見る</Button>
                    </div>
                    <div className="w-full lg:w-[48.627%] mt-4 lg:mt-0">
                        <Button intent="cancel">予約の取り消し</Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
