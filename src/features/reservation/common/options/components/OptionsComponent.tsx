"use client";

import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { ReservationOptionsList } from "@/features/reservation/common/options/components/ReservationOptionsList";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { reservationBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { checkReservationSelectedDate } from "@/features/reservation/common/utils/reservationDateValidUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { OptionsReservationSubmitArea } from "@/features/reservation/common/options/components/OptionsReservationSubmitArea";
import { StoreEquipment } from "@/features/entries/equipment/types";
import { BackCheckResult } from "../../types/backCheckResult";
import { BlockingModalDialog } from "@/components/elements/modal";
import { Button } from "@/components/elements/button";
import { getSessionInfo, setSessionInfo } from "../../utils/reservationCookieUtils";

type Props = {
    equipments: StoreEquipment[];
    redirectPath: string;
    prevPath: string;
};

export const OptionsComponent = ({ equipments, redirectPath, prevPath }: Props) => {
    const { reservationData, setReservationData } = useReservationContext();
    const pathname = usePathname();
    const router = useRouter();
    const prevIndex = 1;
    const currentIndex = 2;
    const nextIndex = 3;

    // ブラウザバック判定の結果
    const [backDecision, setBackDecision] = useState<BackCheckResult>({ type: "none" });

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!reservationData.options || reservationData.options.length === 0) {
            e.preventDefault();
            const answer = confirm("オプション機材が選択されていませんがよろしいですか？");
            if (!answer) return;
        }

        localStorage.removeItem("currentReservationUrl");

        router.push(redirectPath);
    };

    useEffect(() => {
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        const didRedirectByDate = checkReservationSelectedDate(reservationData, redirectPath, router);
        if (didRedirectByDate) return;

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const result = reservationBrowserBack(nextIndex, redirectPath);
        if (result.type === "needDecision") {
            setBackDecision(result);
            return;
        }

        const didRedirectByOrder = checkReservationStepOrder(prevIndex, currentIndex, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "option", currentIndex);
    }, []);

    const handleGoBack = () => {
        const sessionData = getSessionInfo();
        setBackDecision({ type: "none" });
        sessionData.orderIndex = prevIndex;
        setSessionInfo(sessionData, 60 * 30);

        setReservationData({
            options: [],
            equipmentRentalAmount: 0,
            totalAmount: reservationData.rentalAmount,
        });
    };

    const handleBackCancel = () => {
        if (backDecision.type === "needDecision") {
            router.push(backDecision.redirectPath);
        }
    };

    return (
        <>
            <ReservationOptionsList equipments={equipments} />
            <OptionsReservationSubmitArea handleSubmit={handleSubmit} prevPath={prevPath} />
            <BlockingModalDialog open={backDecision.type === "needDecision"}>
                <h2 className="text-sm font-semibold lg:text-lg">確認</h2>
                <p className="text-sm mt-2 lg:mt-4 lg:text-lg">入力データが失われますがよろしいですか？</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Button onClick={handleBackCancel} intent="cancel">
                        キャンセル
                    </Button>
                    <Button onClick={handleGoBack}>オプション選択へ戻る</Button>
                </div>
            </BlockingModalDialog>
        </>
    );
};
