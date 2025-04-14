"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Studio } from "@/types/studio";

type StudioContextType = {
    currentStudio: Studio | null;
    loading: boolean;
    error: string | null;
    setCurrentStudio: (studio: Studio | null) => void;
};

const StudioContext = createContext<StudioContextType | undefined>(undefined);

export const StudioProvider = ({ children }: { children: React.ReactNode }) => {
    let studioId;
    const [currentStudio, setCurrentStudio] = useState<Studio | null>(null as Studio | null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (studioId && typeof studioId === "string") {
            const fetchStudio = async () => {
                setLoading(true);
                try {
                    const response = await fetch(`/api/reservation/studio/${studioId}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch studio: ${response.status}`);
                    }

                    const data: Studio = await response.json();
                    console.log("fetchしたスタジオデータの中身", data);
                    setCurrentStudio(data);
                } catch (error) {
                    setError(error instanceof Error ? error.message : "Unknown error");
                } finally {
                    setLoading(false);
                }
            };

            fetchStudio();
        }
    }, [studioId]);

    return <StudioContext.Provider value={{ currentStudio, loading, error, setCurrentStudio }}>{children}</StudioContext.Provider>;
};

export const useStudio = () => {
    const context = useContext(StudioContext);
    if (!context) {
        throw new Error("useStudio must be used within a StudioProvider");
    }
    return context;
};
