"use client";

import { PaymentMethod } from "@/constants/paymentMethod";
import { ReservationData, useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { getSessionInfo } from "@/utils/cookieUtils";
import bcrypt from "bcryptjs";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";
import { PaymentReservationSubmitArea } from "@/features/reservation/roomSelection/payment/components/PaymentReservationSubmitArea";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { reservationStepBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { ResultList } from "@/features/reservation/common/components/ResultList";
import { PaymentDetail } from "@/features/reservation/common/payment/components/PaymentDetail";
import { PaymentSelect } from "@/features/reservation/common/payment/components/PaymentSelect";

export default function ReservationPaymentPage() {
    const { currentStore } = useStore();
    const { reservationData, setReservationData } = useReservation();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        setReservationData({ paymentMethod: PaymentMethod.LocalPayment, newCreditCardNumber: "", newCreditCardExpiryYear: 0, newCreditCardExpiryMonth: 0, newCreditCardExpiryUserName: "" });
    }, []);

    useEffect(() => {
        const sessionData = getSessionInfo();
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        console.log("sessionDataの中身:payment時点", sessionData);
        console.log("reservationData:payment時点", reservationData);

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByFirstBack = reservationStepBrowserBack(4, 2, `/reservation/${currentStore?.id}/roomSelection/result`, router);
        if (didRedirectByFirstBack) return;

        const didRedirectByOrder = checkReservationStepOrder(2, 3, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "payment", 3);
    }, []);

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
    const [newCreditCardCvcCode, setNewCreditCardCvcCode] = useState<string>("");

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
        if (!/^\d{3,4}$/.test(newCreditCardCvcCode.trim())) {
            errorMessages += "CVCは3桁または4桁の数字で入力してください\n";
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

        const data: Partial<ReservationData> = {
            paymentMethod: mappedPaymentMethod,
        };

        if (paymentMethod === "new") {
            const saltRounds = 10;
            const encryptedCardNumber = bcrypt.hashSync(newCreditCardNumber, saltRounds);
            const encryptedCardCvcCode = bcrypt.hashSync(newCreditCardNumber, saltRounds);
            Object.assign(data, {
                newCreditCardNumber: encryptedCardNumber,
                newCreditCardExpiryYear: selectedYear,
                newCreditCardExpiryMonth,
                newCreditCardExpiryUserName,
                newCreditCardCvcCode: encryptedCardCvcCode,
            });
        }

        setReservationData(data);
        return true;
    };

    return (
        <>
            <PaymentSelect
                paymentMethod={paymentMethod}
                setPaymentMethod={setPaymentMethod}
                selectedYear={selectedYear}
                handleYearChange={handleYearChange}
                newCreditCardNumber={newCreditCardNumber}
                setNewCreditCardNumber={setNewCreditCardNumber}
                newCreditCardExpiryMonth={newCreditCardExpiryMonth}
                setNewCreditCardExpiryMonth={setNewCreditCardExpiryMonth}
                newCreditCardExpiryUserName={newCreditCardExpiryUserName}
                setNewCreditCardExpiryUserName={setNewCreditCardExpiryUserName}
                newCreditCardCvcCode={newCreditCardCvcCode}
                setNewCreditCardCvcCode={setNewCreditCardCvcCode}
            />

            <PaymentDetail />

            <ResultList />

            <PaymentReservationSubmitArea onSubmit={handleSubmit} />
        </>
    );
}
