"use client";

import { PaymentMethod } from "@/constants/paymentMethod";
import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { ResultRecordCommon } from "@/components/elements/reservation/ResultRecordCommon";
import { getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { getDate, getMonth, getWeekday } from "@/utils/dateUtils";
import bcrypt from "bcryptjs";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStudio } from "@/features/reservation/selectedStudio/contexts/StudioContext";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { PaymentRadioOption } from "@/features/reservation/commons/payment/components/PaymentRadioOption";
import { NewCreditCardForm } from "@/features/reservation/commons/payment/components/NewCreditCardForm";
import { ResultRecordOptionItemPaymentPage } from "@/features/reservation/commons/payment/components/ResultRecordOptionItemPaymentPage";
import { PaymentReservationSubmitArea } from "@/features/reservation/selectedStudio/payment/components/PaymentReservationSubmitArea";
import { setReservationUrlPath } from "@/utils/reservaionLocalStorageUtils";

export default function ReservationPaymentPage() {
    const { currentStore } = useStore();
    const { currentStudio } = useStudio();
    const pathname = usePathname();
    const router = useRouter();
    const { reservationData, setReservationData } = useReservation();

    useEffect(() => {
        setReservationData({ paymentMethod: PaymentMethod.LocalPayment, newCreditCardNumber: "", newCreditCardExpiryYear: 0, newCreditCardExpiryMonth: 0, newCreditCardExpiryUserName: "" });
    }, []);

    useEffect(() => {
        const sessionData = getSessionInfo();

        if (!sessionData) {
            router.push(`/reservation/${currentStore?.id}/${currentStudio?.id}/sessionExpired`);
            localStorage.removeItem("reservationData");
            setReservationUrlPath(pathname);
            return;
        }

        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;
        if (currentTime - sessionData.timestamp > allowedDuration) {
            localStorage.removeItem("reservationData");
            router.push(`/reservation/sessionExpired`);
            return;
        }

        if (sessionData.orderIndex === 4) {
            const answer = confirm("入力データが失われますがよろしいですか？");
            if (answer) {
                sessionData.orderIndex = 2;
            } else {
                router.push(`/reservation/${currentStore?.id}/${currentStudio?.id}/result`);
                return;
            }
        }

        if (sessionData.orderIndex !== 2 && sessionData.orderIndex !== 3) {
            router.push(`/reservation/reservationOrderError`);
            localStorage.removeItem("reservationData");
            setReservationUrlPath(pathname);
            return;
        }

        sessionData.lastVisitedPage = "payment";
        sessionData.timestamp = currentTime;
        sessionData.orderIndex = 3;
        setSessionInfo(sessionData, 60 * 30);
    }, [router]);

    const today = new Date();
    const currentYear = today.getFullYear();

    // 年の選択状態（初期値は現在の年）
    const [selectedYear, setSelectedYear] = useState<number>(currentYear);
    const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const year = Number(e.target.value);
        setSelectedYear(year);
    };

    const [paymentMethod, setPaymentMethod] = useState<string>("registered");

    // 新規クレジットカード入力用のローカル状態
    const [newCreditCardNumber, setNewCreditCardNumber] = useState<string>("");
    const [newCreditCardExpiryMonth, setNewCreditCardExpiryMonth] = useState<number>(0);
    const [newCreditCardExpiryUserName, setNewCreditCardExpiryUserName] = useState<string>("");

    // 送信前のバリデーションチェック（新しいクレジットカードの場合）
    const validateNewCreditCardInfo = (): boolean => {
        let errorMessages = "";
        const trimmedCardNumber = newCreditCardNumber.trim();
        if (!/^\d{16}$/.test(trimmedCardNumber)) {
            errorMessages += "カード番号は16桁の数字で入力してください。\n";
        }
        if (!newCreditCardExpiryMonth) {
            errorMessages += "有効月を選択してください。\n";
        }
        if (newCreditCardExpiryUserName.trim() === "") {
            errorMessages += "カード名義を入力してください。\n";
        }

        if (errorMessages) {
            alert(errorMessages);
            return false;
        }
        return true;
    };

    // リンク押下時に Context へ保存する処理
    // 送信成功時は true を返し、エラーがあれば false を返す
    const handleSubmit = (): boolean => {
        let mappedPaymentMethod: PaymentMethod;
        if (paymentMethod === "registered") {
            mappedPaymentMethod = PaymentMethod.RegisteredCreditDebitCard;
        } else if (paymentMethod === "new") {
            mappedPaymentMethod = PaymentMethod.NewCreditCard;
        } else {
            mappedPaymentMethod = PaymentMethod.LocalPayment;
        }

        if (paymentMethod === "new" && !validateNewCreditCardInfo()) {
            return false; // バリデーションエラーの場合、送信中止
        }

        const data: any = {
            paymentMethod: mappedPaymentMethod,
        };

        if (paymentMethod === "new") {
            // bcryptjs を利用してカード番号をハッシュ化
            const saltRounds = 10;
            const encryptedCardNumber = bcrypt.hashSync(newCreditCardNumber, saltRounds);
            Object.assign(data, {
                newCreditCardNumber: encryptedCardNumber,
                newCreditCardExpiryYear: selectedYear,
                newCreditCardExpiryMonth,
                newCreditCardExpiryUserName,
            });
        }

        setReservationData(data);
        return true;
    };

    return (
        <>
            <div className="py-6 border-b border-lightGray4">
                <h2 className="text-[18px] font-semibold">お支払い方法の選択</h2>
                <div className="mt-6">
                    <div className="flex flex-col gap-y-6">
                        <PaymentRadioOption id="registered" value="registered" label="登録済みのクレジットカード / デビットカード" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                        <PaymentRadioOption id="new" value="new" label="新しいクレジットカード" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                        {paymentMethod === "new" && (
                            <NewCreditCardForm
                                selectedYear={selectedYear}
                                handleYearChange={handleYearChange}
                                newCreditCardNumber={newCreditCardNumber}
                                setNewCreditCardNumber={setNewCreditCardNumber}
                                newCreditCardExpiryMonth={newCreditCardExpiryMonth}
                                setNewCreditCardExpiryMonth={setNewCreditCardExpiryMonth}
                                newCreditCardExpiryUserName={newCreditCardExpiryUserName}
                                setNewCreditCardExpiryUserName={setNewCreditCardExpiryUserName}
                            />
                        )}
                        <PaymentRadioOption id="onsite" value="onsite" label="現地決済" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                    </div>
                </div>
            </div>

            <ul className="list-disc mt-6 pl-5">
                <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済は、予約成立と同時に決済処理が行われます。予約成立日がカード利用日となります。</li>
                <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済で「領収書」が必要な場合は、予約完了後にマイページの「領収書データ表示」サービスのご利用が可能です。ご利用に際しては、必ず事前にこちらをご確認ください。 また、領収書データは人数・部屋数・泊数ごとに分割して表示できます。</li>
                <li className="text-[14px] font-light leading-[1.5]">※「クーポン利用後のお支払金額が0円」の場合は、自動的にクーポン利用額が100円分減算され、100円の決済が発生いたします。この場合、減算されたクーポン利用額の100円分は返却されません。</li>
                <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済をご利用いただく場合、安心してご利用いただくため、提携事業者が提供する不正注文検知サービスを利用します。ご利用者の個人情報、注文情報およびご利用の端末情報を提携事業者に必要な範囲内で提供いたします。</li>
                <li className="text-[14px] font-light leading-[1.5]">※クレジットカードでのお支払いは、株式会社リクルートのAirペイ オンラインを利用いたします。</li>
            </ul>

            <div className="mt-[60px] lg:mt-[80px]">
                <h2 className="text-[18px] font-semibold">お支払い方法の選択</h2>
                <div className="p-2 mt-[14px] bg-lightGray4 rounded lg:mt-[24px]">
                    <div className="flex flex-col p-[14px] gap-y-4 bg-white rounded">
                        <ResultRecordCommon label="利用日時" value={`${getMonth(reservationData.selectedDate)}/${getDate(reservationData.selectedDate)} (${getWeekday(reservationData.selectedDate)}) ${reservationData.reservationStartTime} 〜 ${reservationData.reservationEndTime}`} />
                        <ResultRecordCommon label="スタジオ料金" value={`¥${reservationData.baseTotalAmount.toString()}`} />
                        <ResultRecordOptionItemPaymentPage />
                        <ResultRecordCommon label="税別" value={`¥${reservationData.amountExcludingTax.toString()}`} />
                        <ResultRecordCommon label="消費税" value={`¥${reservationData.consumptionTaxAmount.toString()}`} />
                        <ResultRecordCommon label="合計金額" value={`¥${reservationData.resultAmount.toString()}`} />
                    </div>
                </div>
            </div>

            <PaymentReservationSubmitArea onSubmit={handleSubmit} />
        </>
    );
}
