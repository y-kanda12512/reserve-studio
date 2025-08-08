import Image from "next/image";
import { memo } from "react";
import { SlotStatus } from "../types/slotStatus";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    time: string;
    status: SlotStatus;
    getStatusIcon: (status: SlotStatus) => string;
};

const ReservationTimeSlotButtonComponent = ({ time, status, getStatusIcon, ...buttonProps }: Props) => {
    return (
        <button
            {...buttonProps}
            disabled={status === "unavailable"}
            className={`
                                    text-center border border-gray-300 rounded-sm px-1 py-2 text-sm lg:py-4
                                    hover:bg-gray-100 transition-colors duration-200
                                    ${status === "unavailable" ? "cursor-not-allowed" : ""}
                                    ${status === "selected" ? "bg-blue-500 text-white border-blue-500 pointer-events-none" : "hover:bg-gray-100"}
                                `}
        >
            <span className="text-xs lg:text-sm">{time}</span>
            <Image src={getStatusIcon(status)} alt={status} width={20} height={20} className="w-[14px] h-[14px] mt-1 mx-auto object-contain lg:mt-2 lg:w-5 lg:h-5" />
        </button>
    );
};

export const ReservationTimeSlotButton = memo(ReservationTimeSlotButtonComponent);
