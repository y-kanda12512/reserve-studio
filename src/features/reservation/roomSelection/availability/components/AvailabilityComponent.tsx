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
import { BackCheckResult } from "@/features/reservation/common/types/backCheckResult";
import { BlockingModalDialog } from "@/components/elements/modal";
import { Button } from "@/components/elements/button";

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

    // ブラウザバック判定の結果
    const [backDecision, setBackDecision] = useState<BackCheckResult>({ type: "none" });

    const handleSubmit = () => {
        localStorage.setItem("currentReservationUrl", redirectPath);
        router.push(redirectPath);
    };

    useEffect(() => {
        localStorage.removeItem("currentReservationUrl");
    }, []);

    useEffect(() => {
        const result = reservationFirstBrowserBack(2, redirectPath);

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
            <ReservationCalendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} currentStore={currentStore} currentRoom={currentRoom} />
            <ReservationEstimator selectedDate={selectedDate} isReservable={isReservable} setIsReservable={setIsReservable} currentRoom={currentRoom} />
            <AvailabilityReservationSubmitArea isReservable={isReservable} handleSubmit={handleSubmit} />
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
