import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useReservation } from "../../contexts/ReservationContext";

type ReservationSubmitAreaProps = {
    selectedDate: string;
    reservationStartTime: string;
    reservationEndTime: string;
    numberOfPeoPle: number;
    totalAmount: number;
};

export const ReservationSubmitArea = ({ selectedDate, reservationStartTime, reservationEndTime, numberOfPeoPle, totalAmount }: ReservationSubmitAreaProps) => {
    const params = useParams();
    const { studioId } = params;
    const { setReservationData } = useReservation();
    const router = useRouter();

    useEffect(() => {
        const reservationSubmitButton = document.querySelector(".reservation-submit-button");

        const [startHour, startMinute] = reservationStartTime.split(":");
        const [endHour, endMinute] = reservationEndTime.split(":");

        if (selectedDate !== "" && selectedDate !== "" && startHour !== "--" && startMinute !== "--" && endHour !== "--" && endMinute !== "--" && numberOfPeoPle !== 0 && totalAmount !== 0 && numberOfPeoPle !== 0 && totalAmount !== 0) {
            reservationSubmitButton?.classList.remove("inactive");
        } else {
            reservationSubmitButton?.classList.add("inactive");
        }
    }, [reservationStartTime, reservationEndTime, numberOfPeoPle, totalAmount]);

    const handleSubmit = () => {
        setReservationData({
            reservationStartTime: reservationStartTime,
            reservationEndTime: reservationEndTime,
            numberOfPeoPle: numberOfPeoPle,
            baseTotalAmount: totalAmount,
        });

        router.push(`/reservation/${studioId}/options`);
    };

    return (
        <div className="w-full fixed bottom-[0] left-[0] bg-white p-[20px] z-10">
            <div className="flex justify-between">
                <button type="button" className="p-10 text-accent" onClick={() => window.close()}>
                    閉じる
                </button>
                <button type="button" className="reservation-submit-button inactive p-5 bg-accent text-white" onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                    選択の日付で予約する
                </button>
            </div>
        </div>
    );
};
