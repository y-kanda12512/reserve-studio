type Props = {
    label: string;
    children: React.ReactNode;
    isBold: boolean;
};

export const ReservationResultRecord = ({ label, children, isBold }: Props) => {
    return (
        <div className="flex w-full border-b border-b-lightGray4 last:border-b-0">
            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px]">{label}</div>
            <div className={`w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] ${isBold ? "font-semibold" : "font-normal"} `}>{children}</div>
        </div>
    );
};
