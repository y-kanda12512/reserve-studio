"use client";

import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { ReservationOptionsList } from "@/features/reservation/common/options/components/ReservationOptionsList";
import { getSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { reservationStepBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { checkReservationSelectedDate } from "@/features/reservation/common/utils/reservationDateValidUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { OptionsReservationSubmitArea } from "@/features/reservation/common/options/components/OptionsReservationSubmitArea";
import { StoreEquipment } from "@/features/entries/equipment/types";

type Props = {
    equipments: StoreEquipment[];
    redirectPath: string;
    prevPath: string;
};

export const OptionsComponent = ({ equipments, redirectPath, prevPath }: Props) => {
    const { reservationData } = useReservationContext();
    const pathname = usePathname();
    const router = useRouter();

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
        const sessionData = getSessionInfo();
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        console.log("sessionDataの:options時点", reservationData);
        console.log("reservationData:options時点", sessionData);

        const didRedirectByDate = checkReservationSelectedDate(reservationData, redirectPath, router);
        if (didRedirectByDate) return;

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByFirstBack = reservationStepBrowserBack(3, 1, redirectPath, router);
        if (didRedirectByFirstBack) return;

        const didRedirectByOrder = checkReservationStepOrder(1, 2, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "option", 2);
    }, []);

    return (
        <>
            <ReservationOptionsList equipments={equipments} />
            <OptionsReservationSubmitArea handleSubmit={handleSubmit} prevPath={prevPath} />
        </>
    );
};
