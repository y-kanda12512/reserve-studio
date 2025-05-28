import { StoreInstrument } from "../types/storeInstrument";

export const groupInstrumentsByCategory = (instruments: StoreInstrument[]): Record<string, StoreInstrument[]> => {
    return instruments.reduce((acc: Record<string, StoreInstrument[]>, instrument: StoreInstrument) => {
        const category = instrument.categoryName;

        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(instrument);

        return acc;
    }, {});
};
