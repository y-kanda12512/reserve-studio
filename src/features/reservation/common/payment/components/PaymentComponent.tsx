"use client";

import { PaymentMethod } from "@/constants/paymentMethod";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { reservationBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { ResultList } from "@/features/reservation/common/components/ResultList";
import { PaymentDetail } from "@/features/reservation/common/payment/components/PaymentDetail";
import { PaymentSelect } from "@/features/reservation/common/payment/components/PaymentSelect";
import { PaymentReservationSubmitArea } from "@/features/reservation/common/payment/components/PaymentReservationSubmitArea";
import { getSessionInfo, setSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { BackCheckResult } from "@/features/reservation/common/types/backCheckResult";
import { BlockingModalDialog } from "@/components/elements/modal";
import { Button } from "@/components/elements/button";

type Props = {
    redirectPath: string;
    prevPath: string;
};

export const PaymentComponent = ({ redirectPath, prevPath }: Props) => {
    const { setReservationData } = useReservationContext();
    const pathname = usePathname();
    const router = useRouter();
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.WebPayment);
    const prevIndex = 2;
    const currentIndex = 3;
    const [backDecision, setBackDecision] = useState<BackCheckResult>({ type: "none" });

    const handleClick = async () => {
        setReservationData({
            paymentMethod: paymentMethod,
        });

        router.push(redirectPath);
        return;
    };

    const handleGoBack = () => {
        const sessionData = getSessionInfo();
        setBackDecision({ type: "none" });
        sessionData.orderIndex = currentIndex;
        setSessionInfo(sessionData, 60 * 30);

        setReservationData({
            paymentMethod: PaymentMethod.WebPayment,
        });
    };

    const handleBackCancel = () => {
        if (backDecision.type === "needDecision") {
            router.push(backDecision.redirectPath);
        }
    };

    useEffect(() => {
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        const result = reservationBrowserBack(currentIndex, redirectPath);
        if (result.type === "needDecision") {
            setBackDecision(result);
            return;
        }

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByOrder = checkReservationStepOrder(prevIndex, currentIndex, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "payment", currentIndex);
    }, []);

    return (
        <>
            <PaymentSelect paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} />
            <PaymentDetail />
            <ResultList />
            <PaymentReservationSubmitArea handleClick={handleClick} prevPath={prevPath} />
            <BlockingModalDialog open={backDecision.type === "needDecision"}>
                <h2 className="text-sm font-semibold lg:text-lg">確認</h2>
                <p className="text-sm mt-2 lg:mt-4 lg:text-lg">入力データが失われますがよろしいですか？</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Button onClick={handleBackCancel} intent="cancel">
                        キャンセル
                    </Button>
                    <Button onClick={handleGoBack}>支払い選択へ戻る</Button>
                </div>
            </BlockingModalDialog>
        </>
    );
};
