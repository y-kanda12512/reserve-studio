"use client";

import { useEffect, useState } from "react";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { Button } from "@/components/elements/button";
import { ReservationSubmitComponent } from "../../components/ReservationSubmitComponent";

type Props = {
    isReservable: boolean;
    handleSubmit: () => void;
};

export const AvailabilityReservationSubmitArea = ({ handleSubmit, isReservable }: Props) => {
    const { reservationData } = useReservationContext();
    const [isDisabled, setIsDisabled] = useState<boolean>(true);

    useEffect(() => {
        if (reservationData.selectedDate !== "" && reservationData.startTime && reservationData.endTime && reservationData.participantCount !== 0 && reservationData.rentalAmount !== 0 && isReservable) {
            setIsDisabled(false);
        } else {
            setIsDisabled(true);
        }
    }, [reservationData.selectedDate, reservationData.startTime, reservationData.endTime, reservationData.participantCount, reservationData.rentalAmount]);

    return (
        <ReservationSubmitComponent>
            <div className="w-full">
                <Button onClick={handleSubmit} isDisabled={isDisabled} onContextMenu={(e) => e.preventDefault()}>
                    選択の日付で予約する
                </Button>
            </div>
        </ReservationSubmitComponent>
    );
};
