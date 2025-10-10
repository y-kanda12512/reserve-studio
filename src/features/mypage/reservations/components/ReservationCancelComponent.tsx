"use client";

import { Button } from "@/components/elements/button";
import { DismissibleModal } from "@/components/elements/modal/DismissibleModal";
import { FullscreenSpinner } from "@/components/elements/spinner";
import { DetailInfoRow } from "@/components/elements/table";
import { cancelReservation } from "@/features/entries/reservation/api";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { getDay, getMonth, getWeekday, getYear } from "@/utils/dateUtils";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

type Props = {
    reservation: UserReservationDetail;
};

export const ReservationCancelComponent = ({ reservation }: Props) => {
    const [reservationDateTime, setReservationDateTime] = useState<Date>();
    const [reservationDate, setReservationDate] = useState<string>("");
    const [reservationStartTime, setReservationStartTime] = useState<string>("");
    const [reservationEndTime, setReservationEndTime] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const router = useRouter();

    const handleCancel = async () => {
        setIsLoading(true);
        try {
            if (reservation.status !== "confirmed") {
                toast.error("この予約はキャンセル、もしくは利用済みです。");
                return;
            }

            const idToken = await getIdTokenByClient();
            if (!idToken) return;
            await cancelReservation(reservation.id, idToken);
            toast.success("予約をキャンセルしました。");
            router.replace("/mypage/reservations");
        } catch {
            toast.error("予約のキャンセルに失敗しました。しばらく経ってからお試しください。");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!reservation) return;
        setReservationDateTime(new Date(reservation.startTime));
        setReservationDate(reservation.startTime.split("T")[0]);
        setReservationStartTime(reservation.startTime.split("T")[1].substring(0, 5));
        setReservationEndTime(reservation.endTime.split("T")[1].substring(0, 5));
    }, [reservation]);

    useEffect(() => {
        if (reservationDateTime && !dayjs().isBefore(dayjs(reservationDateTime).subtract(7, "day"))) {
            toast.error("キャンセルできるのは予約開始7日前までです");
            router.push(`/mypage/reservations/detail/${reservation.id}`);
        }
    }, [reservation.id, reservationDateTime, router]);

    return (
        <>
            <div className="flex flex-col gap-y-6">
                <div className="p-8 font-semibold text-center bg-darkGray6 lg:text-[18px]">
                    まだ変更手続きは完了していません。
                    <br />
                    予約取り消しボタンを押すまではキャンセルされません。
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約詳細</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRow label="店舗名" isBold={true}>
                            {reservation?.storeName}
                        </DetailInfoRow>
                        <DetailInfoRow label="スタジオ名" isBold={true}>
                            {reservation?.roomName}
                        </DetailInfoRow>
                        <DetailInfoRow label="予約日" isBold={true}>
                            {getYear(reservationDate)}/{getMonth(reservationDate)}/{getDay(reservationDate)}({getWeekday(reservationDate)})
                        </DetailInfoRow>
                        <DetailInfoRow label="予約時間" isBold={true}>
                            {reservationStartTime} 〜 {reservationEndTime}
                        </DetailInfoRow>
                        <DetailInfoRow label="人数" isBold={false}>
                            {reservation?.participantCount}名
                        </DetailInfoRow>
                        <DetailInfoRow label="駐車場" isBold={false}>
                            {reservation?.storeHasParking ? "あり" : "なし"}
                        </DetailInfoRow>
                        <DetailInfoRow label="プラン" isBold={false}>
                            <div className="flex justify-between gap-[20px]">
                                <span>{reservation?.reservationPackName ?? "通常料金"}</span>
                                <span className="font-semibold">¥{reservation?.discountRoomAmount.toLocaleString() ?? 0}</span>
                            </div>
                        </DetailInfoRow>
                        <DetailInfoRow label="オプション" isBold={false}>
                            {reservation?.equipments && reservation.equipments.length > 0 ? (
                                <div className="flex flex-col gap-y-[14px]">
                                    {reservation.equipments.map((equipment) => (
                                        <div key={equipment.id} className="flex justify-between gap-[20px]">
                                            <p>{equipment.name}</p>
                                            <p className="font-semibold">¥{equipment.rentalFee.toLocaleString() ?? 0}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>オプション機材未選択</p>
                            )}
                        </DetailInfoRow>
                        <DetailInfoRow label="合計" isBold={false}>
                            <div className="flex justify-end">
                                <div className="flex justify-end">
                                    <div className="font-semibold">¥{reservation?.totalAmount.toLocaleString() ?? 0}</div>
                                </div>
                            </div>
                        </DetailInfoRow>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約者情報</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRow label="名前" isBold={false}>
                            {reservation?.userName}
                        </DetailInfoRow>
                        <DetailInfoRow label="名前(カナ)" isBold={false}>
                            {reservation?.userNameKana}
                        </DetailInfoRow>
                        <DetailInfoRow label="住所" isBold={false}>
                            〒{reservation?.userPostalCode} {reservation?.userAddress}
                        </DetailInfoRow>
                        <DetailInfoRow label="電話番号" isBold={false}>
                            {reservation?.userPhoneNumber}
                        </DetailInfoRow>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">支払い</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRow label="支払い方法" isBold={false}>
                            {reservation?.paymentMethodName}
                        </DetailInfoRow>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">キャンセル規定</h2>
                    <div>
                        <div>
                            【キャンセルについて】
                            <br />
                            予約日の8日前までのキャンセルは無料です。
                            <br />
                            予約日の7日前以降のキャンセルについては、お手数ですが直接店舗までお問い合わせください。
                            <br />
                            キャンセルが確定した場合、再度ご利用の際はあらためてご予約をお願いいたします。
                        </div>
                        <div className="mt-10">
                            【変更について】
                            <br />
                            ご予約内容の変更をご希望の場合は、一度キャンセルを行い、変更後の内容で再度ご予約ください。
                        </div>
                    </div>
                </div>

                <div className="border border-lightGray4">
                    <DetailInfoRow label="取り消し後のお支払い金額" isBold={true}>
                        <div className="flex justify-end items-center">
                            <div className="font-semibold">¥{reservation.totalAmount.toLocaleString()}</div>
                        </div>
                    </DetailInfoRow>
                </div>

                <div className="flex flex-col-reverse justify-center mt-4 gap-y-4 lg:flex-row lg:gap-x-4 lg:mt-8">
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="cancel" onClick={() => router.push(`/mypage/reservations/detail/${reservation.id}`)} isDisabled={isLoading}>
                            戻る
                        </Button>
                    </div>
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="confirm" onClick={() => setIsModalOpen(true)} isDisabled={isLoading}>
                            予約を取り消す
                        </Button>
                    </div>
                </div>
            </div>
            <DismissibleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="text-center">
                    <p className="leading-relaxed">
                        予約をキャンセルしますか？
                        <br />
                        <span className="font-bold">(この操作は取り消せません)</span>
                    </p>
                    <div className="flex flex-col-reverse justify-center mt-2 gap-y-4 lg:flex-row lg:gap-x-4 lg:mt-4">
                        <div className="w-full lg:max-w-[300px]">
                            <Button
                                intent="cancel"
                                onClick={() => {
                                    setIsModalOpen(false);
                                }}
                                isDisabled={isLoading}
                            >
                                戻る
                            </Button>
                        </div>
                        <div className={`w-full lg:max-w-[300px] ${reservation.status !== "confirmed" ? "hidden" : ""}`}>
                            <Button intent="confirm" onClick={handleCancel} isDisabled={isLoading}>
                                予約を取り消す
                            </Button>
                        </div>
                    </div>
                </div>
            </DismissibleModal>
            <FullscreenSpinner isLoading={isLoading} />
        </>
    );
};
