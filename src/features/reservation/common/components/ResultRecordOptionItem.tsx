import { useReservationContext } from "../contexts/ReservationContext";

export const ResultRecordOptionItem = () => {
    const { reservationData } = useReservationContext();

    return (
        <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
            <div className="flex justify-between items-center">
                <p className="text-xs font-semibold font-light text-darkGray2">オプション料金</p>
                <p className="mt-1 text-[16px] font-semibold">¥{reservationData.equipmentRentalAmount.toLocaleString()}</p>
            </div>
            <div>
                {reservationData.options.map((option) => (
                    <div key={option.id} className="flex justify-between items-center py-2">
                        <div className="text-[12px] font-light">{option.name}</div>
                        <div className="flex justify-between gap-x-5 w-[92px] flex-shrink-0">
                            <div className="whitespace-nowrap text-[12px] font-light">{option.count}個</div>
                            <div className="text-[12px] font-light font-semibold">¥{option.rentalFee.toLocaleString()}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
