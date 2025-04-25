import { memo } from "react";
import { InstrumentSelection } from "../types/InstrumentSelection";
import { StudioInstrument } from "../types/studioInstrument";

type Props = {
    value: string;
    selectedInstruments: Record<number, InstrumentSelection>;
    studioInstruments: StudioInstrument[];
};

export const ResultRecordOptionItemOptionsPage = memo(({ value, selectedInstruments, studioInstruments }: Props) => {
    return (
        <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
            <p className="text-[11px] font-light text-darkGray2">オプション料金</p>
            <p className="mt-1 text-[16px] font-semibold text-accent">{value}</p>
            <div>
                {Object.entries(selectedInstruments)
                    .filter(([, selection]) => selection.checked)
                    .map(([id, selection]) => {
                        const instrument = studioInstruments.find((inst) => inst.id === Number(id));
                        if (!instrument) return null;
                        return (
                            <div key={id} className="flex justify-between items-center border-b border-gray-200 py-2">
                                <div className="flex justify-between gap-x-2">
                                    <div className="text-[12px] font-light">{instrument.name}</div>
                                    <div className="flex justify-between gap-x-5 w-[92px] flex-shrink-0">
                                        <div className="whitespace-nowrap text-[12px] font-light">{selection.quantity}個</div>
                                        <div className="text-[12px] font-light font-semibold">¥{instrument.pricePerHour * selection.quantity}</div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
            </div>
        </div>
    );
});
