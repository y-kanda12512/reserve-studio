"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { buildQueryString } from "@/utils/buildQueryString";
import { getStore } from "@/features/entries/store/api";
import { ReservationStoreInfo } from "@/features/entries/store/types";

type StoreContextType = {
    currentStore: ReservationStoreInfo | null;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
    const { storeId } = useParams();
    const [currentStore, setCurrentStore] = useState<ReservationStoreInfo | null>(null);

    const initialQueryParams = {
        fields: ["id", "name", "hasParking"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchStore = async () => {
                try {
                    const res = await getStore(storeId, qs);

                    if (!res.ok) {
                        throw new Error(`Failed to fetch store: ${res.status}`);
                    }

                    const data: ReservationStoreInfo = await res.json();
                    console.log("fetchした店舗データの中身", data);

                    setCurrentStore(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchStore();
        }
    }, [storeId, qs]);

    return <StoreContext.Provider value={{ currentStore }}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error("useStore must be used within a StoreProvider");
    }
    return context;
};
