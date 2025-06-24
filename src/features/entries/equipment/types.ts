export type StoreInstrument = {
    id: string;
    equipmentName: string;
    categoryName: string;
    rentalFee: number;
    stockQuantity: number;
    inUseCount: number;
};

export type InstrumentDetail = {
    id: string;
    name: string;
    quantity: string;
    rentalFee: number;
};
