"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Store } from "@/types/store";

type StoreContextType = {
    currentStore: Store | null;
    loading: boolean;
    error: string | null;
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
    const { storeId } = useParams();
    const [currentStore, setCurrentStore] = useState<Store | null>(null as Store | null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchStore = async () => {
                setLoading(true);
                try {
                    const response = await fetch(`/api/reservation/store/${storeId}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch store: ${response.status}`);
                    }

                    const data: Store = await response.json();
                    console.log("fetchした店舗データの中身", data);
                    setCurrentStore(data);
                } catch (error) {
                    setError(error instanceof Error ? error.message : "Unknown error");
                } finally {
                    setLoading(false);
                }
            };

            fetchStore();
        }
    }, [storeId]);

    return <StoreContext.Provider value={{ currentStore, loading, error }}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) {
        throw new Error("useStore must be used within a StoreProvider");
    }
    return context;
};
