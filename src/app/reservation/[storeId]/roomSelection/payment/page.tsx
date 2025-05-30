"use client";

import { PaymentMethod } from "@/constants/paymentMethod";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { getSessionInfo } from "@/utils/cookieUtils";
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
    const [cardComplete, setCardComplete] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<string>(PaymentMethod.LocalPayment);
    const [isButtonActive, setIsButtonActive] = useState<boolean>(false);

    useEffect(() => {
        setIsButtonActive(paymentMethod !== PaymentMethod.NewCreditCard || cardComplete);
    }, [paymentMethod, cardComplete]);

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

        setReservationData({ paymentMethod: PaymentMethod.LocalPayment, paymentMethodId: "" });
        updateReservationSession(currentTime, "payment", 3);
    }, []);

    return (
        <>
            <PaymentSelect paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} setCardComplete={setCardComplete} />

            <PaymentDetail />

            <ResultList />

            <PaymentReservationSubmitArea isButtonActive={!isButtonActive} />
        </>
    );
}
