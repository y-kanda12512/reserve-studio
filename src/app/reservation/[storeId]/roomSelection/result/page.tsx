"use client";

import { formatSelectedDate } from "@/features/reservation/common/utils/timeZoneFunctions";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";
import { ReservationResultRecord } from "@/features/reservation/common/result/components/ReservationResultRecord";
import { ResultReservationSubmitArea } from "@/features/reservation/roomSelection/result/components/ResultReservationSubmitArea";
import { getSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { useRoom } from "@/features/reservation/roomSelection/contexts/RoomContext";
import { buildQueryString } from "@/utils/buildQueryString";
import { useAuthUser } from "@/hooks/useAuthUser";
import { Prefecture } from "@/features/entries/prefecture/types";
import { getUser, patchUser } from "@/features/entries/user/api";
import { getPrefectures } from "@/features/entries/prefecture/api";
import { attachCardToCustomer, createCustomer, findCustomerById } from "@/utils/stripeUtils";
import { ReservationUserInfo } from "@/features/entries/user/types";
import Stripe from "stripe";
import { getIdToken } from "@/utils/getIdToken";
import { buildReservationPostData } from "@/features/reservation/common/result/utils/buildReservationPostData";
import { ReservationPostData } from "@/features/entries/reservation/types";
import { postReservation } from "@/features/entries/reservation/api";
import { PaymentMethod } from "@/constants/paymentMethod";
import { useAuthStatus } from "@/hooks/useAuthStatus";

export default function ReservationResultPage() {
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();
    const { reservationData } = useReservation();
    const [formattedDate, setFormattedDate] = useState<string>("--年--月--日(--");
    const pathname = usePathname();
    const router = useRouter();
    const [prefectures, setPrefectures] = useState<Prefecture[] | undefined>(undefined);
    const [userPrefecture, setUserPrefecture] = useState<string>("");
    const [currentUser, setCurrentUser] = useState<ReservationUserInfo | null>(null);
    const [privacyCheck, setPrivacyCheck] = useState<boolean>(false);
    const { user, isLoading } = useAuthUser();

    useAuthStatus();

    const handlePrivacyCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPrivacyCheck(e.target.checked);
    };

    const handleSubmit = async () => {
        if (!user || !currentUser || !currentStore || !currentRoom) {
            alert("ログインまたは店舗情報がありません");
            return;
        }

        const idToken = await getIdToken();
        const stripeCustomerId = currentUser.stripeCustomerId;
        let stripeCustomer: Stripe.Customer | null = null;

        try {
            if (stripeCustomerId && typeof stripeCustomerId === "string" && stripeCustomerId.trim() !== "") {
                stripeCustomer = await findCustomerById(stripeCustomerId);
            }
        } catch (error: unknown) {
            console.error("❌ findCustomerById で例外が発生しました:", error);
        }

        switch (reservationData.paymentMethod) {
            case PaymentMethod.NewCreditCard:
                try {
                    let result: Stripe.Customer | Stripe.PaymentMethod;
                    if (stripeCustomer) {
                        result = await attachCardToCustomer({
                            customerId: stripeCustomer.id,
                            paymentMethodId: reservationData.paymentMethodId,
                            metadata: {
                                phone: currentUser.phoneNumber,
                                address: `${userPrefecture}${currentUser.city}${currentUser.streetAddress}`,
                            },
                        });
                    } else {
                        const newCustomer = await createCustomer({
                            email: currentUser.email,
                            name: `${currentUser.firstName} ${currentUser.lastName}`,
                            metadata: {
                                phone: currentUser.phoneNumber,
                                address: `${userPrefecture}${currentUser.city}${currentUser.streetAddress} ${currentUser.building}`,
                            },
                        });

                        // 新規作成したCustomerIdをユーザーテーブルのStripeCustomerIdに更新する
                        if (idToken) {
                            await patchUser(currentUser.id, idToken, { stripeCustomerId: newCustomer.id });
                        }

                        if (!reservationData.paymentMethodId) {
                            alert("カード情報が取得できていません");
                            return;
                        }
                        result = await attachCardToCustomer({
                            customerId: newCustomer.id,
                            paymentMethodId: reservationData.paymentMethodId,
                            metadata: {
                                phone: currentUser.phoneNumber,
                                address: `${userPrefecture}${currentUser.city}${currentUser.streetAddress} ${currentUser.building}`,
                            },
                        });
                    }

                    console.log("Stripe 処理結果:", result);
                } catch (error: unknown) {
                    console.error("予約処理中にエラー:", error);
                    alert("エラーが発生しました。時間を置いて再度お試しください。");

                    return;
                }

                break;
            case PaymentMethod.RegisteredCreditDebitCard:
                // 既存顧客の基本で設定しているクレジットカードでAPIを叩く
                break;
        }

        try {
            const reservationPostData: ReservationPostData = buildReservationPostData(reservationData, currentUser.id, currentStore.id);

            if (idToken) {
                console.log("reservationPostDataの中身:", reservationPostData);

                await postReservation(reservationPostData, currentRoom.id, idToken);
                alert("予約が完了しました");
            }

            router.push(`/reservation/${currentStore.id}/roomSelection/thanks`);
        } catch (error: unknown) {
            alert("予約失敗");
            if (error instanceof Error) {
                console.error("user error:", error.message);
                console.error(error.stack);
            } else {
                console.error("user unknown error:", error);
            }
            return;
        }
    };

    useEffect(() => {
        if (reservationData.selectedDate) {
            setFormattedDate(formatSelectedDate(reservationData.selectedDate));
        }
    }, [reservationData.selectedDate]);

    const usersQueryParams = {
        fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "prefectureCode", "city", "streetAddress", "building", "email", "phoneNumber", "stripeCustomerId"],
    };

    const usersQueryString = buildQueryString(usersQueryParams);

    useEffect(() => {
        if (user) {
            const fetchCurrentUser = async () => {
                try {
                    const data: ReservationUserInfo = await getUser(user?.uid, usersQueryString);
                    console.log("取得した予約者情報", data);
                    setCurrentUser(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchCurrentUser();
        }
    }, [user, usersQueryString]);

    const prefecturesQueryParams = {
        fields: ["code", "name"],
    };

    const prefecturesQueryString = buildQueryString(prefecturesQueryParams);

    useEffect(() => {
        const fetchPrefectures = async () => {
            try {
                const data: Prefecture[] = await getPrefectures(prefecturesQueryString);
                setPrefectures(data);
            } catch (error: unknown) {
                if (error instanceof Error) {
                    console.error("fetchPrefectures error:", error.message);
                    console.error(error.stack);
                } else {
                    console.error("fetchPrefectures unknown error:", error);
                }
            }
        };

        fetchPrefectures();
    }, [prefecturesQueryString]);

    useEffect(() => {
        if (!prefectures || !currentUser) return;

        setUserPrefecture(prefectures[parseInt(currentUser?.prefectureCode, 10) - 1].name);
    }, [prefectures, currentUser]);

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

    if (isLoading) {
        return <p>認証中...</p>;
    }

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
                        <ReservationResultRecord label="店舗名" isBold={true}>
                            {currentStore?.name}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="スタジオ名" isBold={true}>
                            {currentRoom?.name}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="予約日" isBold={true}>
                            {formattedDate}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="予約時間" isBold={true}>
                            {reservationData.startTimeOnly} 〜 {reservationData.endTimeOnly}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="人数" isBold={false}>
                            {reservationData.participantCount}名
                        </ReservationResultRecord>
                        <ReservationResultRecord label="駐車場" isBold={false}>
                            {currentStore?.hasParking ? "あり" : "なし"}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="プラン" isBold={false}>
                            <div className="flex justify-between gap-[20px]">
                                <span>{reservationData.packName ?? "通常料金"}</span>
                                <span className="font-semibold">{reservationData.baseTotalAmount.toLocaleString()}</span>
                            </div>
                        </ReservationResultRecord>
                        <ReservationResultRecord label="オプション" isBold={false}>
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
                        </ReservationResultRecord>
                        <ReservationResultRecord label="消費税" isBold={false}>
                            <div className="flex justify-end">
                                <div className="font-semibold">¥{reservationData.taxAmount.toLocaleString()}</div>
                            </div>
                        </ReservationResultRecord>
                        <ReservationResultRecord label="合計" isBold={false}>
                            <div className="flex justify-end">
                                <div className="flex justify-end">
                                    <div className="font-semibold">¥{reservationData.totalAmount.toLocaleString()}</div>
                                </div>
                            </div>
                        </ReservationResultRecord>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">予約者情報</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <ReservationResultRecord label="名前" isBold={false}>
                            {currentUser?.firstName} {currentUser?.lastName}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="名前(カナ)" isBold={false}>
                            {currentUser?.firstNameKana} {currentUser?.lastNameKana}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="住所" isBold={false}>
                            {userPrefecture}
                            {currentUser?.city}
                            {currentUser?.streetAddress}
                            {currentUser?.building}
                        </ReservationResultRecord>
                        <ReservationResultRecord label="電話番号" isBold={false}>
                            {currentUser?.phoneNumber}
                        </ReservationResultRecord>
                    </div>
                </div>

                <div>
                    <h2 className="pb-[14px] text-[18px] font-semibold">支払い</h2>
                    <div className="flex flex-col border border-lightGray4">
                        <ReservationResultRecord label="支払い方法" isBold={false}>
                            {reservationData.paymentMethod === "LOCAL_PAYMENT" ? "現地決済" : reservationData.paymentMethod === "NEW_CREDIT_CARD" ? "新しいクレジットカード" : reservationData.paymentMethod === "REGISTERED_CREDIT_DEBIT_CARD" ? "登録済みのクレジットカード / デビットカード" : <></>}
                        </ReservationResultRecord>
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
                <label htmlFor="your-privacy" className="cursor-pointer">
                    <input type="checkbox" id="your-privacy" className="reservation-privacy__input" onChange={handlePrivacyCheck} />
                    <span className="reservation-privacy__label-text">
                        <Link className="text-accent" target="_blank" href="#">
                            プライバシーポリシー
                        </Link>
                        に同意する
                    </span>
                </label>
            </div>

            <ResultReservationSubmitArea privacyCheck={privacyCheck} handleSubmit={handleSubmit} />
        </>
    );
}
