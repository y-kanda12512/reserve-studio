import { memo } from "react";

type Props = {
    label: string;
    value: string;
};

const ResultRecordCommonComponent = ({ label, value }: Props) => {
    return (
        <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4 last:border-none">
            <p className="text-[11px] font-light text-darkGray2">{label}</p>
            <p className="mt-1 text-[16px] font-semibold text-accent">{value}</p>
        </div>
    );
};

export const ResultRecordCommon = memo(ResultRecordCommonComponent);
