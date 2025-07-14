"use client";

import { formatSelectedDate } from "@/features/reservation/common/utils/timeZoneFunctions";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { useStoreContext } from "@/features/reservation/common/contexts/StoreContext";
import { getSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { ReservationUserInfo } from "@/features/entries/user/types";
import { PaymentMethod } from "@/constants/paymentMethod";
import { postReservation } from "@/features/entries/reservation/api";
import { PostReservationRes, ReservationPostData } from "@/features/entries/reservation/types";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "@/libs/stripe/stripeClient";
import CheckoutForm from "@/features/stripe/components/CheckOutForm";
import { ResultReservationSubmitArea } from "@/features/reservation/common/result/components/ResultReservationSubmitArea";
import { BlockingModalDialog } from "@/components/elements/modal";
import { DetailInfoRow } from "@/components/elements/table";
import { buildReservationPostData } from "@/features/reservation/common/result/utils/buildReservationPostData";
import { useRoomContext } from "../../contexts/RoomContext";
import { toast } from "react-toastify";

type Props = {
    currentUser: ReservationUserInfo | null;
};

export const ResultComponent = ({ currentUser }: Props) => {
    const { currentStore } = useStoreContext();
    const { currentRoom } = useRoomContext();
    const { reservationData } = useReservationContext();
    const [formattedDate, setFormattedDate] = useState<string>("--年--月--日(--");
    const pathname = usePathname();
    const router = useRouter();
    const [privacyCheck, setPrivacyCheck] = useState<boolean>(false);
    const [clientSecret, setClientSecret] = useState<string | null>(null);

    useEffect(() => {
        if (reservationData.selectedDate) {
            setFormattedDate(formatSelectedDate(reservationData.selectedDate));
        }
    }, [reservationData.selectedDate]);

    useEffect(() => {
        const sessionData = getSessionInfo();
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        console.log("sessionDataの中身:result時点", sessionData);
        console.log("reservationData:result時点", reservationData);

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByOrder = checkReservationStepOrder(3, 4, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "result", 4);
    }, []);

    const handlePrivacyCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPrivacyCheck(e.target.checked);
    };

    const handleSubmit = async () => {
        if (!currentUser || !currentStore || !currentRoom) {
            toast.error("ログインまたは店舗情報がありません");
            return;
        }
        const idToken = await getIdTokenByClient();

        // 予約情報送信処理
        try {
            const reservationPostData: ReservationPostData = buildReservationPostData(reservationData, currentUser.id, currentStore.id);

            if (!idToken) return;
            console.log("reservationPostDataの中身:", reservationPostData);

            const postReservationRes: PostReservationRes = await postReservation(reservationPostData, currentRoom.id, idToken);
            console.log("予約POSTレスポンス", postReservationRes);
            console.log("clientSecret", postReservationRes.clientSecret);

            // Webカードを選択していた場合はクライアントシークレットを保存してモーダルを出す
            if (reservationData.paymentMethod === PaymentMethod.WebPayment) {
                setClientSecret(postReservationRes.clientSecret);
            } else {
                router.push(`/reservation/thanks`);
            }
        } catch (error: unknown) {
            toast.error("エラーが発生しました、しばらく経ってからお試しください。");
            if (error instanceof Error) {
                console.error("user error:", error.message);
                console.error(error.stack);
            } else {
                console.error("user unknown error:", error);
            }
            return;
        }
    };

    return (
        <>
            <div className="flex gap-x-3.5 items-center p-[14px] bg-attention lg:pt-6 lg:pr-[18px] lg:pb-6 lg:pl-5">
                <div className="flex-shrink-0">
                    <Image src="/reservation/warning.png" alt="危険アイコン" width={52} height={52} className="w-[52px] h-[52px] object-contain" />
                </div>
                <div>
                    <p className="text-textAttention text-[18px] font-semibold lg:text-[24px]">予約はまだ成立していません</p>
                    <p className="text-[12px] font-light lg:text-[16px]">予約内容をご確認の上、「予約を確定する」ボタンを押してください。</p>
                </div>
            </div>
            <div className="flex flex-col gap-y-6 mt-6">
                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約詳細</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRow label="店舗名" isBold={true}>
                            {currentStore?.name}
                        </DetailInfoRow>
                        <DetailInfoRow label="スタジオ名" isBold={true}>
                            {currentRoom?.name}
                        </DetailInfoRow>
                        <DetailInfoRow label="予約日" isBold={true}>
                            {formattedDate}
                        </DetailInfoRow>
                        <DetailInfoRow label="予約時間" isBold={true}>
                            {reservationData.startTimeOnly} 〜 {reservationData.endTimeOnly}
                        </DetailInfoRow>
                        <DetailInfoRow label="人数" isBold={false}>
                            {reservationData.participantCount}名
                        </DetailInfoRow>
                        <DetailInfoRow label="駐車場" isBold={false}>
                            {currentStore?.hasParking ? "あり" : "なし"}
                        </DetailInfoRow>
                        <DetailInfoRow label="プラン" isBold={false}>
                            <div className="flex justify-between gap-[20px]">
                                <span>{reservationData.packName ?? "通常料金"}</span>
                                <span className="font-semibold">¥{reservationData.rentalAmount.toLocaleString()}</span>
                            </div>
                        </DetailInfoRow>
                        <DetailInfoRow label="オプション" isBold={false}>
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
                        </DetailInfoRow>
                        <DetailInfoRow label="合計" isBold={false}>
                            <div className="flex justify-end">
                                <div className="flex justify-end">
                                    <div className="font-semibold">¥{reservationData.totalAmount.toLocaleString()}</div>
                                </div>
                            </div>
                        </DetailInfoRow>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約者情報</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRow label="名前" isBold={false}>
                            {currentUser?.lastName} {currentUser?.firstName}
                        </DetailInfoRow>
                        <DetailInfoRow label="名前(カナ)" isBold={false}>
                            {currentUser?.lastNameKana} {currentUser?.firstNameKana}
                        </DetailInfoRow>
                        <DetailInfoRow label="住所" isBold={false}>
                            {currentUser?.prefectureName}
                            {currentUser?.city}
                            {currentUser?.streetAddress}
                            {currentUser?.building}
                        </DetailInfoRow>
                        <DetailInfoRow label="電話番号" isBold={false}>
                            {currentUser?.phoneNumber}
                        </DetailInfoRow>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">支払い</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <DetailInfoRow label="支払い方法" isBold={false}>
                            {reservationData.paymentMethod === "LOCAL_PAYMENT" ? "現地決済" : "Web決済"}
                        </DetailInfoRow>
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
            </div>

            <div className="mt-[24px] lg:mt-[40px]">
                <label htmlFor="your-privacy" className="flex items-start gap-2 cursor-pointer select-none">
                    <input id="your-privacy" type="checkbox" className="peer sr-only" onChange={handlePrivacyCheck} />
                    <span aria-hidden="true" className="h-6 w-6 shrink-0 bg-[url('/common/checkboxUnchecked.png')] bg-contain bg-center peer-checked:bg-[url('/common/checkboxChecked.png')]" />
                    <span className="text-sm leading-relaxed">
                        <Link href="/privacy" target="_blank" className="text-accent underline hover:opacity-70">
                            プライバシーポリシー
                        </Link>
                        に同意する
                    </span>
                </label>
            </div>

            {clientSecret && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                    <BlockingModalDialog>
                        <CheckoutForm
                            onComplete={() => {
                                router.push(`/reservation/thanks`);
                            }}
                            redirectPath={`/reservation/thanks`}
                        />
                    </BlockingModalDialog>
                </Elements>
            )}

            <ResultReservationSubmitArea privacyCheck={privacyCheck} handleSubmit={handleSubmit} />
        </>
    );
};
