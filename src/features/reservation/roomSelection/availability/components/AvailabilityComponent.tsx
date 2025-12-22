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

type Props = {
    redirectPath: string;
};

type ViewMode = "day" | "month";

export const AvailabilityComponent = ({ redirectPath }: Props) => {
    const [selectedDate, setSelectedDate] = useState(() => dayjs().format("YYYY-MM-DD"));
    const { defaultData, setReservationData } = useReservationContext();
    const router = useRouter();
    const { currentStore } = useStoreContext();
    const { currentRoom } = useRoomContext();
    const currentIndex = 1;
    const [isReservable, setIsReservable] = useState<boolean>(false);
    const [isRouting, setIsRouting] = useState<boolean>(false);
    const [backDecision, setBackDecision] = useState<BackCheckResult>({ type: "none" });
    const [viewMode, setViewMode] = useState<ViewMode>("day");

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

    const handleChangeViewMode = (e: React.MouseEvent<HTMLButtonElement>) => {
        setViewMode(e.currentTarget.value as ViewMode);
    };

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
            <button value="day" onClick={handleChangeViewMode} className={`p-4 border ${viewMode === "day" ? "bg-accent" : ""}`}>
                日
            </button>
            <button value="month" onClick={handleChangeViewMode} className={`p-4 border ${viewMode === "month" ? "bg-accent" : ""}`}>
                月
            </button>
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
