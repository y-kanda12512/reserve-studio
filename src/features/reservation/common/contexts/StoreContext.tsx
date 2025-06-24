"use client";

import { createContext, useContext } from "react";
import { ReservationStoreInfo } from "@/features/entries/store/types";

type StoreContextType = {
    currentStore: ReservationStoreInfo | null;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children, currentStore }: { children: React.ReactNode; currentStore: ReservationStoreInfo | null }) => {
    return <StoreContext.Provider value={{ currentStore }}>{children}</StoreContext.Provider>;
};

export const useStoreContext = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error("useStoreContext must be used within a StoreProvider");
    }
    return context;
};
