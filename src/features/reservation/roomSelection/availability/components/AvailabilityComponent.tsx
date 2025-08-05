"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ReservationCalendar } from "@/features/reservation/common/availability/components/ReservationCalendar";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { reservationFirstBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/common/availability/components/AvailabilityReservationSubmitArea";
import { useRoomContext } from "../../contexts/RoomContext";
import { useStoreContext } from "@/features/reservation/common/contexts/StoreContext";
import { ReservationEstimator } from "@/features/reservation/common/availability/components/ReservationEstimator";

type Props = {
    redirectPath: string;
};

export const AvailabilityComponent = ({ redirectPath }: Props) => {
    const [selectedDate, setSelectedDate] = useState<string>("");
    const { defaultData, setReservationData } = useReservationContext();
    const router = useRouter();
    const { currentStore } = useStoreContext();
    const { currentRoom } = useRoomContext();

    // 予約の可否判定
    const [isReservable, setIsReservable] = useState<boolean>(false);

    localStorage.removeItem("currentReservationUrl");

    const handleSubmit = () => {
        localStorage.setItem("currentReservationUrl", redirectPath);
        router.push(redirectPath);
    };

    useEffect(() => {
        const didRedirectByDate = reservationFirstBrowserBack(2, redirectPath, defaultData, setReservationData, router);
        if (didRedirectByDate) return;

        setReservationSession();
        setReservationData(defaultData);
    }, []);

    return (
        <>
            <ReservationCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} currentStore={currentStore} currentRoom={currentRoom} />
            <ReservationEstimator selectedDate={selectedDate} isReservable={isReservable} setIsReservable={setIsReservable} currentRoom={currentRoom} />
            <AvailabilityReservationSubmitArea isReservable={isReservable} handleSubmit={handleSubmit} />
        </>
    );
};
