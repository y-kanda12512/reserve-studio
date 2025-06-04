import { memo } from "react";

type Props = {
    label: string;
    value: string;
    isDayInfo?: boolean;
};

const ResultRecordCommonComponent = ({ label, value, isDayInfo = false }: Props) => {
    return (
        <div className="flex justify-between items-center gap-y-1 pb-3 border-b border-lightGray4 last:border-none">
            <p className="text-xs font-semibold font-light text-darkGray2">{label}</p>
            <p className={`mt-1 text-[16px] font-semibold ${isDayInfo ? "text-accent" : ""}`}>{value}</p>
        </div>
    );
};

export const ResultRecordCommon = memo(ResultRecordCommonComponent);
