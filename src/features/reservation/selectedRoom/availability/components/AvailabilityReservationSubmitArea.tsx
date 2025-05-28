import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/elements/button/Button";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";
import { useRoom } from "../../contexts/RoomContext";
import { useSubmitAreaObserver } from "@/features/reservation/common/hooks/useSubmitAreaObserver";

export const AvailabilityReservationSubmitArea = () => {
    const { reservationData } = useReservation();
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();
    const router = useRouter();
    const [isDisabled, setIsDisabled] = useState<boolean>(true);

    useSubmitAreaObserver();

    useEffect(() => {
        if (reservationData.selectedDate !== "" && reservationData.startTime && reservationData.endTime && reservationData.participantCount !== 0 && reservationData.baseTotalAmount !== 0) {
            setIsDisabled(false);
        } else {
            setIsDisabled(true);
        }
    }, [reservationData.selectedDate, reservationData.startTime, reservationData.endTime, reservationData.participantCount, reservationData.baseTotalAmount]);

    const handleSubmit = () => {
        router.push(`/reservation/${currentStore?.id}/${currentRoom?.id}/options`);
    };

    return (
        <div className="res-info-form__submit-area fixed bottom-0 left-0 w-full bg-white opacity-0 transition-all duration-300 ease-linear z-[100] js-show:opacity-100 js-show">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-y-5 lg:gap-y-0 lg:gap-x-5 p-5 lg:px-5 lg:py-10 max-w-[800px] mx-auto border-accent">
                <div className="block relative pl-4 text-[#3c5ada] text-sm font-light transition-opacity duration-300 hover:opacity-70 before:content-[''] before:absolute before:w-[8px] before:h-[13px] before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                    <button type="button" className="text-accent" onClick={() => window.close()}>
                        閉じる
                    </button>
                </div>
                <div className="w-full lg:max-w-[320px]">
                    <Button onClick={handleSubmit} isDisabled={isDisabled} onContextMenu={(e) => e.preventDefault()}>
                        選択の日付で予約する
                    </Button>
                </div>
            </div>
        </div>
    );
};
