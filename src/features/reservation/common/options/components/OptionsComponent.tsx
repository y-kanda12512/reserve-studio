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
import { BackCheckResult } from "@/features/reservation/common/types/backCheckResult";
import { BlockingModalDialog } from "@/components/elements/modal";
import { Button } from "@/components/elements/button";
import { getSessionInfo, setSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";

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
    const [emptyOptionModalOpen, setEmptyOptionModalOpen] = useState(false);
    const [backDecision, setBackDecision] = useState<BackCheckResult>({ type: "none" });

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        if (!reservationData.options || reservationData.options.length === 0) {
            setEmptyOptionModalOpen(true);
            return;
        }

        localStorage.removeItem("currentReservationUrl");
        router.push(redirectPath);
    };

    const handleEmptyProceed = () => {
        setEmptyOptionModalOpen(false);
        localStorage.removeItem("currentReservationUrl");
        router.push(redirectPath);
    };

    const handleEmptyCancel = () => {
        setEmptyOptionModalOpen(false);
    };

    const handleGoBack = () => {
        const sessionData = getSessionInfo();
        setBackDecision({ type: "none" });
        sessionData.orderIndex = currentIndex;
        setSessionInfo(sessionData, 60 * 30);

        setReservationData({
            options: [],
            equipmentRentalAmount: 0,
            totalAmount: reservationData.rentalAmount,
        });
    };

    const handleBackCancel = () => {
        if (backDecision.type === "needDecision") {
            const session = getSessionInfo();
            if (session) {
                session.orderIndex = currentIndex + 1;
                setSessionInfo(session, 60 * 30);
            }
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

        const didRedirectByDate = checkReservationSelectedDate(reservationData, redirectPath, router);
        if (didRedirectByDate) return;

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByOrder = checkReservationStepOrder(prevIndex, currentIndex, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "option", currentIndex);
    }, []);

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
            <BlockingModalDialog open={emptyOptionModalOpen}>
                <h2 className="text-sm font-semibold lg:text-lg">確認</h2>
                <p className="text-sm mt-2 lg:mt-4 lg:text-lg">オプション機材が選択されていません。選択せずに次へ進みますか？</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Button onClick={handleEmptyCancel} intent="cancel">
                        戻る
                    </Button>
                    <Button onClick={handleEmptyProceed}>選択せず進む</Button>
                </div>
            </BlockingModalDialog>
        </>
    );
};
