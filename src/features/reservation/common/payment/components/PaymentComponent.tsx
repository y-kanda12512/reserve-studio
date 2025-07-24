"use client";

import { PaymentMethod } from "@/constants/paymentMethod";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { reservationStepBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { ResultList } from "@/features/reservation/common/components/ResultList";
import { PaymentDetail } from "@/features/reservation/common/payment/components/PaymentDetail";
import { PaymentSelect } from "@/features/reservation/common/payment/components/PaymentSelect";
import { PaymentReservationSubmitArea } from "@/features/reservation/common/payment/components/PaymentReservationSubmitArea";

type Props = {
    redirectPath: string;
    prevPath: string;
};

export const PaymentComponent = ({ redirectPath, prevPath }: Props) => {
    const { setReservationData } = useReservationContext();
    const pathname = usePathname();
    const router = useRouter();
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.WebPayment);

    const handleClick = async () => {
        setReservationData({
            paymentMethod: paymentMethod,
        });

        router.push(redirectPath);
        return;
    };

    useEffect(() => {
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByFirstBack = reservationStepBrowserBack(4, 2, redirectPath, router);
        if (didRedirectByFirstBack) return;

        const didRedirectByOrder = checkReservationStepOrder(2, 3, pathname, router);
        if (didRedirectByOrder) return;

        setReservationData({ paymentMethod: PaymentMethod.LocalPayment });

        updateReservationSession(currentTime, "payment", 3);
    }, []);

    return (
        <>
            <PaymentSelect paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} />

            <PaymentDetail />

            <ResultList />

            <PaymentReservationSubmitArea handleClick={handleClick} prevPath={prevPath} />
        </>
    );
};
