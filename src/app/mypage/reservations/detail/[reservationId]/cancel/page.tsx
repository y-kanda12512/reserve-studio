"use client";

import { Button } from "@/components/elements/button/Button";
import { DetailInfoRecord } from "@/components/elements/reservation/DetailInfoRecord";
import { getReservation } from "@/features/entries/reservation/api";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { buildQueryString } from "@/utils/buildQueryString";
import { getWeekday } from "@/utils/dateUtils";
import { getIdToken } from "@/utils/getIdToken";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ReservationCancelPage() {
    const { reservationId } = useParams();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [reservation, setReservation] = useState<UserReservationDetail>();
    const [reservationDate, setReservationDate] = useState<string>("");
    const [reservationStartTime, setReservationStartTime] = useState<string>("");
    const [reservationEndTime, setReservationEndTime] = useState<string>("");

    useEffect(() => {
        const initialQueryParams = {
            fields: ["id", "storeName", "roomName", "startTime", "endTime", "participantCount", "storeHasParking", "reservationPackName", "equipmentId", "equipmentName", "equipmentQuantity", "equipmentRentalFee", "baseRoomAmount", "taxAmount", "totalAmount", "paymentMethodName", "userName", "userNameKana", "userPostalCode", "userAddress", "userPhoneNumber"],
        };
        const qs = buildQueryString(initialQueryParams);

        if (reservationId && typeof reservationId === "string") {
            const fetchReservation = async () => {
                const idToken = await getIdToken();
                try {
                    if (!idToken) return;
                    const data: UserReservationDetail = await getReservation(reservationId, qs);
                    console.log("data:", data);

                    if (!data) return;
                    setReservation(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                } finally {
                    setIsLoading(false);
                }
            };

            fetchReservation();
        }
    }, []);

    useEffect(() => {
        if (!reservation) return;
        setReservationDate(reservation.startTime.split("T")[0]);
        setReservationStartTime(reservation.startTime.split("T")[1].substring(0, 5));
        setReservationEndTime(reservation.startTime.split("T")[1].substring(0, 5));
    }, [reservation]);

    if (isLoading) {
        return <p>予約データ取得中...</p>;
    }

    return (
        <>
            <div className="flex flex-col gap-y-6 mt-6">
                <div className="mt-8 p-8 text-[18px] font-semibold text-center bg-darkGray6">
                    まだ変更手続きは完了していません。
                    <br />
                    予約取り消しボタンを押すまではキャンセルされません。
                </div>

                <div className="mt-4">
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約者情報</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRecord label="店舗名" isBold={true}>
                            {reservation?.storeName}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="スタジオ名" isBold={true}>
                            {reservation?.roomName}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="予約日" isBold={true}>
                            {reservationDate.split("-")[0]}/{reservationDate.split("-")[1]}/{reservationDate.split("-")[2]}({getWeekday(reservationDate)})
                        </DetailInfoRecord>
                        <DetailInfoRecord label="予約時間" isBold={true}>
                            {reservationStartTime} 〜 {reservationEndTime}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="人数" isBold={false}>
                            {reservation?.participantCount}名
                        </DetailInfoRecord>
                        <DetailInfoRecord label="駐車場" isBold={false}>
                            {reservation?.storeHasParking ? "あり" : "なし"}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="プラン" isBold={false}>
                            <div className="flex justify-between gap-[20px]">
                                <span>{reservation?.reservationPackName ?? "通常料金"}</span>
                                <span className="font-semibold">¥{reservation?.baseRoomAmount}</span>
                            </div>
                        </DetailInfoRecord>
                        <DetailInfoRecord label="オプション" isBold={false}>
                            {reservation?.equipments && reservation.equipments.length > 0 ? (
                                <div className="flex flex-col gap-y-[14px]">
                                    {reservation.equipments.map((equipment) => (
                                        <div key={equipment.id} className="flex justify-between gap-[20px]">
                                            <p>{equipment.name}</p>
                                            <p className="font-semibold">¥{equipment.rentalFee}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>オプション機材未選択</p>
                            )}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="消費税" isBold={false}>
                            <div className="flex justify-end">
                                <div className="font-semibold">¥{reservation?.taxAmount}</div>
                            </div>
                        </DetailInfoRecord>
                        <DetailInfoRecord label="合計" isBold={false}>
                            <div className="flex justify-end">
                                <div className="flex justify-end">
                                    <div className="font-semibold">¥{reservation?.totalAmount}</div>
                                </div>
                            </div>
                        </DetailInfoRecord>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約者情報</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRecord label="名前" isBold={false}>
                            {reservation?.userName}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="名前(カナ)" isBold={false}>
                            {reservation?.userNameKana}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="住所" isBold={false}>
                            {reservation?.userPostalCode}
                            {reservation?.userAddress}
                        </DetailInfoRecord>
                        <DetailInfoRecord label="電話番号" isBold={false}>
                            {reservation?.userPhoneNumber}
                        </DetailInfoRecord>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">支払い</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRecord label="支払い方法" isBold={false}>
                            {reservation?.paymentMethodName}
                        </DetailInfoRecord>
                    </div>
                </div>

                <div>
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
                </div>

                <div className="border border-lightGray4">
                    <DetailInfoRecord label="取り消し後のお支払い金額" isBold={true}>
                        <div className="flex justify-end items-center">
                            <div className="font-semibold">¥{reservation?.taxAmount}</div>
                        </div>
                    </DetailInfoRecord>
                </div>

                <div className="flex flex-col justify-center mt-4 gap-y-4 lg:flex-row lg:gap-x-4 lg:mt-8">
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="cancel" onClick={() => window.history.back()}>
                            戻る
                        </Button>
                    </div>
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="confirm">予約を取り消す</Button>
                    </div>
                </div>
            </div>
        </>
    );
}
