"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ReservationMonthCalendar } from "@/features/reservation/common/availability/components/ReservationMonthCalendar";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { reservationBrowserBack } from "@/features/reservation/common/utils/reservationNavigationUtils";
import { setReservationSession } from "@/features/reservation/common/utils/reservationStepSessionUtils";
import { AvailabilityReservationSubmitArea } from "@/features/reservation/common/availability/components/AvailabilityReservationSubmitArea";
import { useRoomContext } from "../../contexts/RoomContext";
import { useStoreContext } from "@/features/reservation/common/contexts/StoreContext";
import { ReservationEstimator } from "@/features/reservation/common/availability/components/ReservationEstimator";
import { BackCheckResult } from "@/features/reservation/common/types/backCheckResult";
import { BlockingModalDialog } from "@/components/elements/modal";
import { Button } from "@/components/elements/button";
import { ReservationDayCalendar } from "@/features/reservation/common/availability/components/ReservationDayCalendar";
import dayjs from "dayjs";
import { CalendarChangeTab } from "./CalendarChangeTab";

type Props = {
    redirectPath: string;
};

export const AvailabilityComponent = ({ redirectPath }: Props) => {
    const [selectedDate, setSelectedDate] = useState(() => dayjs().format("YYYY-MM-DD"));
    const { defaultData, setReservationData } = useReservationContext();
    const router = useRouter();
    const { currentStore } = useStoreContext();
    const { currentRoom, viewMode, handleChangeViewMode } = useRoomContext();
    const currentIndex = 1;
    const [isReservable, setIsReservable] = useState<boolean>(false);
    const [isRouting, setIsRouting] = useState<boolean>(false);
    const [backDecision, setBackDecision] = useState<BackCheckResult>({ type: "none" });

    const handleSubmit = () => {
        setIsRouting(true);
        localStorage.setItem("currentReservationUrl", redirectPath);
        router.push(redirectPath);
    };

    useEffect(() => {
        const result = reservationBrowserBack(currentIndex, redirectPath);
        if (result.type === "needDecision") {
            setBackDecision(result);
            return;
        }

        setReservationSession();
        setReservationData(defaultData);
    }, []);

    const handleGoBack = () => {
        localStorage.removeItem("reservationData");
        setReservationData(defaultData);
        setBackDecision({ type: "none" });
    };

    const handleBackCancel = () => {
        if (backDecision.type === "needDecision") {
            router.push(backDecision.redirectPath);
        }
    };

    return (
        <>
            <CalendarChangeTab value={"day"} onClick={handleChangeViewMode} text={"日"} viewMode={viewMode} />
            <CalendarChangeTab value={"month"} onClick={handleChangeViewMode} text={"月"} viewMode={viewMode} />
            {viewMode === "day" ? <ReservationDayCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} /> : <ReservationMonthCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} currentStore={currentStore} currentRoom={currentRoom} />}{" "}
            <ReservationEstimator selectedDate={selectedDate} isReservable={isReservable} setIsReservable={setIsReservable} currentRoom={currentRoom} />
            <AvailabilityReservationSubmitArea isRouting={isRouting} isReservable={isReservable} handleSubmit={handleSubmit} />
            <BlockingModalDialog open={backDecision.type === "needDecision"}>
                <h2 className="text-sm font-semibold lg:text-lg">確認</h2>
                <p className="text-sm mt-2 lg:mt-4 lg:text-lg">入力データが失われますがよろしいですか？</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <Button onClick={handleBackCancel} intent="cancel">
                        キャンセル
                    </Button>
                    <Button onClick={handleGoBack}>日付選択へ戻る</Button>
                </div>
            </BlockingModalDialog>
        </>
    );
};
