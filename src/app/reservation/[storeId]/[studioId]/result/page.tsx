import { formatSelectedDate } from "@/features/reservation/availability/utils/timeZoneFunctions";
import { useReservation } from "@/features/reservation/contexts/ReservationContext";
import { useStore } from "@/features/reservation/contexts/StoreContext";
import { ReservationResultRecord } from "@/features/reservation/result/components/ReservationResultRecord";
import { ReservationSubmitArea } from "@/features/reservation/result/components/ReservationSubmitArea";
import { useStudio } from "@/features/reservation/selectedStudio/contexts/StudioContext";
import { getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect } from "react";

export default function ReservationResultPage() {
    const { currentStore } = useStore();
    const { currentStudio } = useStudio();
    const { reservationData } = useReservation();
    const router = useRouter();
    const params = useParams();
    const { studioId } = params;
    const selectedDateFormatted = formatSelectedDate(reservationData.selectedDate);

    useEffect(() => {
        const sessionData = getSessionInfo();

        if (!sessionData) {
            router.push(`/reservation/${studioId}/sessionExpired`);
            localStorage.removeItem("reservationData");
            return;
        }

        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;
        if (currentTime - sessionData.timestamp > allowedDuration) {
            router.push(`/reservation/${studioId}/sessionExpired`);
            localStorage.removeItem("reservationData");
            return;
        }

        // 次にアクセス可能なページは orderIndex: 2 であることを想定
        if (sessionData.orderIndex !== 3 && sessionData.orderIndex !== 4) {
            // ここでは、順番違いの場合の URL を /sessionError とする
            router.push(`/reservation/${studioId}/reservationOrderError`);
            localStorage.removeItem("reservationData");
            return;
        }

        // 正常な場合、次のページに進む前にセッション情報を更新する例
        sessionData.lastVisitedPage = "result";
        sessionData.timestamp = currentTime;
        sessionData.orderIndex = 4; // 結果画面到達後は 4 にする
        setSessionInfo(sessionData, 60 * 30);
    }, [router]);

    return (
        <>
            <Script src="/js/reservationConfirmButton.js" strategy="afterInteractive" />
            <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-[24px] gap-y-[24px] lg:mt-[40px]">
                <div className="w-full">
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
                            <div className="flex flex-col">
                                <ReservationResultRecord label="店舗名" isBold={true}>
                                    {currentStore?.name}
                                </ReservationResultRecord>
                                <ReservationResultRecord label="スタジオ名" isBold={true}>
                                    {currentStudio?.name}
                                </ReservationResultRecord>
                                <ReservationResultRecord label="予約日" isBold={true}>
                                    {selectedDateFormatted}
                                </ReservationResultRecord>
                                <ReservationResultRecord label="予約時間" isBold={true}>
                                    {reservationData.reservationStartTime} 〜 {reservationData.reservationEndTime}
                                </ReservationResultRecord>
                                <ReservationResultRecord label="人数" isBold={false}>
                                    {reservationData.numberOfPeoPle}名
                                </ReservationResultRecord>
                                <ReservationResultRecord label="駐車場" isBold={false}>
                                    {currentStore?.hasParking ? "あり" : "なし"}
                                </ReservationResultRecord>
                                <ReservationResultRecord label="プラン" isBold={false}>
                                    <div className="flex justify-between gap-[20px]">
                                        <span>¥{reservationData.amountPlan === "basic" ? "通常料金" : reservationData.amountPlan === "night" ? "深夜料金" : ""}</span>
                                        <span className="font-semibold">{reservationData.baseTotalAmount.toLocaleString()}</span>
                                    </div>
                                </ReservationResultRecord>
                                <ReservationResultRecord label="オプション" isBold={false}>
                                    <div className="flex flex-col gap-y-[14px]">
                                        {reservationData.options.map((option) => (
                                            <div key={option.id} className="flex justify-between gap-[20px]">
                                                <p>{option.name}</p>
                                                <p className="font-semibold">¥{option.amount.toLocaleString()}</p>
                                            </div>
                                        ))}
                                    </div>
                                </ReservationResultRecord>
                                <ReservationResultRecord label="消費税" isBold={false}>
                                    <div className="flex justify-end">
                                        <div className="font-semibold">¥{reservationData.consumptionTaxAmount.toLocaleString()}</div>
                                    </div>
                                </ReservationResultRecord>
                                <ReservationResultRecord label="合計" isBold={false}>
                                    <div className="flex justify-end">
                                        <div className="flex justify-end">
                                            <div className="font-semibold">¥{reservationData.resultAmount.toLocaleString()}</div>
                                        </div>
                                    </div>
                                </ReservationResultRecord>
                            </div>
                        </div>
                        <div>
                            <h2 className="pb-[14px] text-[18px] font-semibold">支払い方法</h2>
                            <div className="flex flex-col">
                                <ReservationResultRecord label="店舗名" isBold={false}>
                                    {reservationData.paymentMethod}
                                </ReservationResultRecord>
                            </div>
                        </div>
                        <div>
                            <h2 className="pb-[14px] text-[18px] font-semibold">駐車場</h2>
                            <div className="flex flex-col">
                                <ReservationResultRecord label="店舗名" isBold={false}>
                                    <span>{currentStore?.parkingDetils}</span>
                                    <span>※詳しくは店舗へお問合せください。</span>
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
                            <input type="checkbox" id="your-privacy" className="reservation-privacy__input" />
                            <span className="reservation-privacy__label-text">
                                <Link className="text-accent" target="_blank" href="#">
                                    プライバシーポリシー
                                </Link>
                                に同意する
                            </span>
                        </label>
                    </div>

                    <ReservationSubmitArea />
                </div>
            </div>
        </>
    );
}
