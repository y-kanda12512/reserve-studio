import { useReservation } from "@/features/reservation/commons/contexts/ReservationContext";
import { useStore } from "@/features/reservation/commons/contexts/StoreContext";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStudio } from "../../contexts/StudioContext";
import { Button } from "@/components/elements/button/Button";

type ReservationSubmitAreaProps = {
    selectedDate: string;
    reservationStartTime: string;
    reservationEndTime: string;
    numberOfPeoPle: number;
    totalAmount: number;
};

export const AvailabilityReservationSubmitArea = ({ selectedDate, reservationStartTime, reservationEndTime, numberOfPeoPle, totalAmount }: ReservationSubmitAreaProps) => {
    const { setReservationData } = useReservation();
    const { currentStore } = useStore();
    const { currentStudio } = useStudio();
    const pathname = usePathname();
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

        if (pathname.includes("studioSelection")) {
            router.push(`/reservation/${currentStore?.id}/studioSelection/options`);
        } else {
            router.push(`/reservation/${currentStore?.id}/${currentStudio?.id}/options`);
        }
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
                    <Button className="reservation-submit-button" onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                        選択の日付で予約する
                    </Button>
                </div>
            </div>
        </div>
    );
};
