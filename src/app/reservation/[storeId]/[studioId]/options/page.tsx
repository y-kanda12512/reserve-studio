"use client";

import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { ReservationOptionsList } from "@/features/reservation/commons/options/components/ResultRecordOptionItemOptionsPage";
import { getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { useStudio } from "@/features/reservation/selectedStudio/contexts/StudioContext";
import { OptionsReservationSubmitArea } from "@/features/reservation/selectedStudio/options/components/OptionsReservationSubmitArea";
import { checkReservationSelectedDate } from "@/features/reservation/commons/utils/reservationDateValidUtils";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/commons/utils/reservationSessionUtils";
import { reservationStepBrowserBack } from "@/features/reservation/commons/utils/reservationNavigationUtils";
import { checkReservationStepOrder } from "@/features/reservation/commons/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/commons/utils/reservationStepSessionUtils";

export default function ReservationOptionPage() {
    const { currentStore } = useStore();
    const { currentStudio } = useStudio();
    const { reservationData } = useReservation();
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        const sessionData = getSessionInfo();
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        console.log("sessionDataの:options時点", reservationData);
        console.log("reservationData:options時点", sessionData);

        const didRedirectByDate = checkReservationSelectedDate(reservationData, `/reservation/${currentStore?.id}/${currentStudio?.id}/availability`, router);
        if (didRedirectByDate) return;

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByFirstBack = reservationStepBrowserBack(3, 1, `/reservation/${currentStore?.id}/${currentStudio?.id}/payment`, router);
        if (didRedirectByFirstBack) return;

        const didRedirectByOrder = checkReservationStepOrder(1, 2, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "option", 2);
    }, []);

    return (
        <>
            <h2 className="text-base font-bold mb-3 lg:text-lg">オプション機材</h2>
            <ReservationOptionsList />
            <OptionsReservationSubmitArea />
        </>
    );
}
