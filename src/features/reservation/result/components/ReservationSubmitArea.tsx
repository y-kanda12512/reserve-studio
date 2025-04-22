import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { ReservationDataFormatType } from "../types/reservationDataFormatType";
import { registerReservation, reservationDataFormat } from "../utils/reservationResultFunctions";
import { app } from "@/libs/FirebaseConfig";
import { useReservation } from "../../contexts/ReservationContext";

export const ReservationSubmitArea = () => {
    const params = useParams();
    const { studioId } = params;
    const { reservationData } = useReservation();
    const auth = getAuth(app);
    const [reservationDataFormatted, setReservationDataFormatted] = useState<ReservationDataFormatType>();

    const userId = auth.currentUser?.uid;

    useEffect(() => {
        if (studioId && typeof studioId === "string" && userId) {
            const formattedData = reservationDataFormat(userId, studioId, reservationData);
            setReservationDataFormatted(formattedData);
        }
    }, [studioId, userId, reservationData]);

    const handleSubmit = async () => {
        if (reservationDataFormatted) {
            registerReservation(reservationDataFormatted);
        }
    };

    return (
        <div className="w-full fixed bottom-0 left-0 bg-white p-[20px] z-10">
            <div className="flex justify-between">
                <button type="button" className="p-10 text-accent" onClick={() => window.history.back()}>
                    お支払い選択に戻る
                </button>
                <Link href={`/reservation/${studioId}/result`} className="reservation-submit-button p-10 bg-accent text-white" onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                    予約確定
                </Link>
            </div>
        </div>
    );
};
