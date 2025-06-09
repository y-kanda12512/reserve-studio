"use client";

import { Button } from "@/components/elements/button/Button";
import { DetailInfoRecord } from "@/components/elements/reservation/DetailInfoRecord";
import { UserReservation } from "@/features/entries/reservation/types";
import { buildQueryString } from "@/utils/buildQueryString";
import { useEffect, useState } from "react";

export default function ReservationDetailPage() {
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [reservation, setReservation] = useState<UserReservation>();

    useEffect(() => {
        const initialQueryParams = {
            fields: ["id", "storeName", "roomName", "startTime", "endTime", "participantCount", "totalAmount", "paymentMethodCode", "baseRoomAmount", "taxAmount", "totalAmount"],
        };
        const qs = buildQueryString(initialQueryParams);

        if (currentUserInfo?.id && typeof currentUserInfo?.id === "string") {
            const fetchReservations = async () => {
                try {
                    const data: userReservation[] = await getUserReservations(currentUserInfo.id, qs, idToken);

                    setReservations(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                } finally {
                    setIsLoading(false);
                }
            };

            fetchReservations();
        }
    }, []);

    return (
        <>
            <div className="flex flex-col gap-y-6 mt-6">
                {/* <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約詳細</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRecord label="店舗名" isBold={true}></DetailInfoRecord>
                        <DetailInfoRecord label="スタジオ名" isBold={true}></DetailInfoRecord>
                        <DetailInfoRecord label="予約日" isBold={true}></DetailInfoRecord>
                        <DetailInfoRecord label="予約時間" isBold={true}></DetailInfoRecord>
                        <DetailInfoRecord label="人数" isBold={false}>
                            名
                        </DetailInfoRecord>
                        <DetailInfoRecord label="駐車場" isBold={false}></DetailInfoRecord>
                        <DetailInfoRecord label="プラン" isBold={false}>
                            <div className="flex justify-between gap-[20px]">
                                <span></span>
                                <span className="font-semibold"></span>
                            </div>
                        </DetailInfoRecord>
                        <DetailInfoRecord label="オプション" isBold={false}>
                            {reservationData.options && reservationData.options.length > 0 ? (
                                <div className="flex flex-col gap-y-[14px]">
                                    {reservationData.options.map((option) => (
                                        <div key={option.id} className="flex justify-between gap-[20px]">
                                            <p>{option.name}</p>
                                            <p className="font-semibold">¥{option.rentalFee.toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>オプション機材未選択</p>
                            )}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="消費税" isBold={false}>
                            <div className="flex justify-end">
                                <div className="font-semibold">¥</div>
                            </div>
                        </DetailInfoRecord>
                        <DetailInfoRecord label="合計" isBold={false}>
                            <div className="flex justify-end">
                                <div className="flex justify-end">
                                    <div className="font-semibold">¥</div>
                                </div>
                            </div>
                        </DetailInfoRecord>
                    </div>
                </div> */}

                {/* <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約者情報</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRecord label="名前" isBold={false}></DetailInfoRecord>
                        <DetailInfoRecord label="名前(カナ)" isBold={false}></DetailInfoRecord>
                        <DetailInfoRecord label="住所" isBold={false}></DetailInfoRecord>
                        <DetailInfoRecord label="電話番号" isBold={false}></DetailInfoRecord>
                    </div>
                </div> */}

                {/* <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">支払い</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRecord label="支払い方法" isBold={false}>
                            {reservationData.paymentMethod === "LOCAL_PAYMENT" ? "現地決済" : reservationData.paymentMethod === "NEW_CREDIT_CARD" ? "新しいクレジットカード" : reservationData.paymentMethod === "REGISTERED_CREDIT_DEBIT_CARD" ? "登録済みのクレジットカード / デビットカード" : <></>}
                        </DetailInfoRecord>
                    </div>
                </div> */}

                {/* <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">キャンセル規定</h2>
                    <div>
                        <div>
                            【キャンセルについて】
                            <br />
                            3日前までは無料でキャンセル可能です。
                            <br />
                            予約日当日、前日、前々日はご予約料金の100％がキャンセル料金として発生いたします。
                            <br />
                            キャンセル確定後、再度利用する場合は改めてご予約ください。有料期間のキャンセルの場合も同様であり、キャンセル確定後は原則再度利用する場合は予約が必要です。
                        </div>
                        <div className="mt-10">
                            【変更について】
                            <br />
                            3日前までは自由に変更可能です。時間短縮も可能です。
                            <br />
                            前々日、前日、当日の変更の場合、1度限り変更が可能です。ただし、予約日以降の日程に変更することはできません。また、お時間の短縮はできません。
                            <br />
                            変更のご連絡は、ご利用開始時刻までに店舗までお電話にてお願いいたします。
                            <br />
                            予約時間の追加、延長はご予約状況により可能です。
                        </div>
                    </div>
                </div> */}

                <div className="flex flex-col justify-center mt-4 gap-y-4 lg:flex-row lg:gap-x-4 lg:mt-8">
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="cancel">戻る</Button>
                    </div>
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="confirm">予約を取り消す</Button>
                    </div>
                </div>
            </div>
        </>
    );
}
