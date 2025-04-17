import { StudioInstrument } from "../types/studioInstrument";

export const groupInstrumentsByCategory = (instruments: StudioInstrument[]): Record<string, StudioInstrument[]> => {
    return instruments.reduce((acc: Record<string, StudioInstrument[]>, instrument: StudioInstrument) => {
        const category = instrument.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(instrument);
        return acc;
    }, {});
};
