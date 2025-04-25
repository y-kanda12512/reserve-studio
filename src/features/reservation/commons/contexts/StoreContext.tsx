"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Store } from "@/types/store";
import { buildQueryString } from "@/utils/buildQueryString";

type StoreContextType = {
    currentStore: Store | null;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
    const { storeId } = useParams();
    const [currentStore, setCurrentStore] = useState<Store | null>(null);

    const initialQueryParams = {
        fields: ["id", "name"],
        offset: 0,
        limit: 100,
        order: "updated_date",
        sort: "desc",
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchStore = async () => {
                try {
                    const response = await fetch(`/api/store/${storeId}?${qs}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch store: ${response.status}`);
                    }

                    const data: Store = await response.json();
                    console.log("fetchした店舗データの中身", data);
                    setCurrentStore(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchStore();
        }
    }, [storeId]);

    return <StoreContext.Provider value={{ currentStore }}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error("useStore must be used within a StoreProvider");
    }
    return context;
};
