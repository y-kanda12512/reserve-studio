import React, { useEffect, useState } from "react";
import { app } from "@/libs/FirebaseConfig";
import { getAuth } from "firebase/auth";
import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { useStudio } from "../../contexts/StudioContext";
import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { registerReservation, reservationDataFormat } from "@/features/reservation/commons/result/utils/reservationResultFunctions";
import { ReservationDataFormatType } from "@/features/reservation/commons/result/types/reservationDataFormatType";

export const ResultReservationSubmitArea = () => {
    const router = useRouter();
    const { currentStudio } = useStudio();
    const { reservationData } = useReservation();
    const auth = getAuth(app);
    const [reservationDataFormatted, setReservationDataFormatted] = useState<ReservationDataFormatType>();

    const userId = auth.currentUser?.uid;

    useEffect(() => {
        if (currentStudio?.id && typeof currentStudio.id === "string" && userId) {
            const formattedData = reservationDataFormat(userId, currentStudio?.id, reservationData);
            setReservationDataFormatted(formattedData);
        }
    }, [currentStudio?.id, userId, reservationData]);

    const handleSubmit = async () => {
        if (reservationDataFormatted) {
            registerReservation(reservationDataFormatted);
            router.push("reservation/thanks");
        }
    };

    return (
        <div className="res-info-form__submit-area fixed bottom-0 left-0 w-full bg-white opacity-0 transition-all duration-300 ease-linear z-[100] js-show:opacity-100 js-show">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-y-5 lg:gap-y-0 lg:gap-x-5 p-5 lg:px-5 lg:py-10 max-w-[800px] mx-auto border-accent">
                <div className="block relative pl-4 text-accent text-sm font-light transition-opacity duration-300 hover:opacity-70 before:content-[''] before:absolute before:w-[8px] before:h-[13px] before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                    <button type="button" className="text-accent" onClick={() => window.history.back()}>
                        お支払いに戻る
                    </button>
                </div>
                <div className="w-full lg:max-w-[320px]">
                    <Button className="res-info-form__submit inactive" onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                        予約確定
                    </Button>
                </div>
            </div>
        </div>
    );
};
