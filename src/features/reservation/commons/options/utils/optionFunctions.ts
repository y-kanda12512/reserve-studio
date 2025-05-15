import { RoomInstrument } from "../types/roomInstrument";

export const groupInstrumentsByCategory = (instruments: RoomInstrument[]): Record<string, RoomInstrument[]> => {
    return instruments.reduce((acc: Record<string, RoomInstrument[]>, instrument: RoomInstrument) => {
        const category = instrument.category;

        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(instrument);

        return acc;
    }, {});
};
