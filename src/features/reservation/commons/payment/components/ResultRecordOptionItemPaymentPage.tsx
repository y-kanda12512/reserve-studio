import { useReservation } from "../../contexts/ReservationContext";

export const ResultRecordOptionItemPaymentPage = () => {
    const { reservationData } = useReservation();

    return (
        <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
            <p className="text-[11px] font-light text-darkGray2">オプション料金</p>
            <p className="mt-1 text-[16px] font-semibold text-accent">¥{reservationData.optionTotalAmount}</p>
            <div>
                {reservationData.options.map((option) => (
                    <div key={option.id} className="flex justify-between items-center border-b border-gray-200 py-2">
                        <div className="flex justify-between gap-x-2">
                            <div className="text-[12px] font-light">{option.name}</div>
                            <div className="flex justify-between gap-x-5 w-[92px] flex-shrink-0">
                                <div className="whitespace-nowrap text-[12px] font-light">{option.count}個</div>
                                <div className="text-[12px] font-light font-semibold">¥{option.baseHourlyRate}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
