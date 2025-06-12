"use client";

import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { ReservationOptionsList } from "@/features/reservation/common/options/components/ReservationOptionsList";
import { getSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";
import { checkReservationSelectedDate } from "@/features/reservation/common/utils/reservationDateValidUtils";
import { checkReservationCookieTimeOut, checkReservationSessionExpired } from "@/features/reservation/common/utils/reservationSessionUtils";
import { reservationStepBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { checkReservationStepOrder } from "@/features/reservation/common/utils/reservationStepOrderUtils";
import { updateReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { useRoom } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { useAuthStatus } from "@/hooks/useAuthStatus";
import { OptionsReservationSubmitArea } from "@/features/reservation/common/options/components/OptionsReservationSubmitArea";

export default function ReservationOptionPage() {
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();
    const { reservationData } = useReservation();
    const pathname = usePathname();
    const router = useRouter();

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!reservationData.options || reservationData.options.length === 0) {
            e.preventDefault();
            const answer = confirm("オプション機材が選択されていませんがよろしいですか？");
            if (!answer) return;
        }

        localStorage.removeItem("currentReservationUrl");

        router.push(`/reservation/${currentStore?.id}/${currentRoom?.id}/payment`);
    };

    useEffect(() => {
        const sessionData = getSessionInfo();
        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;

        localStorage.setItem("currentReservationUrl", pathname);

        console.log("sessionDataの:options時点", reservationData);
        console.log("reservationData:options時点", sessionData);

        const didRedirectByDate = checkReservationSelectedDate(reservationData, `/reservation/${currentStore?.id}/${currentRoom?.id}/availability`, router);
        if (didRedirectByDate) return;

        const didRedirectBySession = checkReservationSessionExpired(pathname, router);
        if (didRedirectBySession) return;

        const didRedirectByTimeout = checkReservationCookieTimeOut(currentTime, allowedDuration, pathname, router);
        if (didRedirectByTimeout) return;

        const didRedirectByFirstBack = reservationStepBrowserBack(3, 1, `/reservation/${currentStore?.id}/${currentRoom?.id}/payment`, router);
        if (didRedirectByFirstBack) return;

        const didRedirectByOrder = checkReservationStepOrder(1, 2, pathname, router);
        if (didRedirectByOrder) return;

        updateReservationSession(currentTime, "option", 2);
    }, []);

    useAuthStatus();

    return (
        <>
            <ReservationOptionsList />
            <OptionsReservationSubmitArea handleSubmit={handleSubmit} />
        </>
    );
}
