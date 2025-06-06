"use client";

import { PaymentMethod } from "@/constants/paymentMethod";
import { useStripe, useElements, CardNumberElement } from "@stripe/react-stripe-js";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { getSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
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
import { useRoom } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { useAuthStatus } from "@/hooks/useAuthStatus";

export default function ReservationPaymentPage() {
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();
    const { reservationData, setReservationData } = useReservation();
    const pathname = usePathname();
    const router = useRouter();
    const stripe = useStripe();
    const elements = useElements();
    const [cardComplete, setCardComplete] = useState(false);
    const [cardholderName, setCardholderName] = useState("");
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.LocalPayment);
    const [isButtonActive, setIsButtonActive] = useState<boolean>(false);
    const [cardholderValid, setCardholderValid] = useState(false);

    useAuthStatus();

    const handleClick = async (): Promise<void> => {
        if (paymentMethod === PaymentMethod.NewCreditCard) {
            if (!stripe || !elements) return;
            const result = await stripe.createPaymentMethod({
                type: "card",
                card: elements.getElement(CardNumberElement)!,
                billing_details: {
                    name: cardholderName,
                },
            });
            if (result.error) {
                alert(result.error.message);
                return;
            }
            setReservationData({
                paymentMethodId: result.paymentMethod.id,
                paymentMethod: PaymentMethod.NewCreditCard,
            });
        } else {
            setReservationData({
                paymentMethodId: "",
                paymentMethod: paymentMethod,
            });
        }

        router.push(`/reservation/${currentStore?.id}/${currentStore?.id}/result`);
        return;
    };

    useEffect(() => {
        setIsButtonActive(paymentMethod !== PaymentMethod.NewCreditCard ? true : cardComplete && cardholderValid);
    }, [paymentMethod, cardComplete, cardholderValid]);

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

        const didRedirectByFirstBack = reservationStepBrowserBack(4, 2, `/reservation/${currentStore?.id}/${currentRoom?.id}/result`, router);
        if (didRedirectByFirstBack) return;

        const didRedirectByOrder = checkReservationStepOrder(2, 3, pathname, router);
        if (didRedirectByOrder) return;

        setReservationData({ paymentMethod: PaymentMethod.LocalPayment, paymentMethodId: "" });

        updateReservationSession(currentTime, "payment", 3);
    }, []);

    return (
        <>
            <PaymentSelect paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} setCardComplete={setCardComplete} cardholderName={cardholderName} setCardholderName={setCardholderName} setCardholderValid={setCardholderValid} />

            <PaymentDetail />

            <ResultList />

            <PaymentReservationSubmitArea isButtonActive={!isButtonActive} handleClick={handleClick} />
        </>
    );
}
