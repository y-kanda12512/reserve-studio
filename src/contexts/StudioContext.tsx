"use client";

import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { Studio } from "@/types/studio";
import { useParams } from "next/navigation";

type StudioContextType = {
    studios: Studio[] | null;
    setStudioId: Dispatch<SetStateAction<string>>;
    currentStudio: Studio | null;
    setCurrentStudio: (studio: Studio | null) => void;
};

const StudioContext = createContext<StudioContextType | undefined>(undefined);

export const StudioProvider = ({ children }: { children: React.ReactNode }) => {
    const { storeId } = useParams();
    const [studioId, setStudioId] = useState<string>("1");
    const [studios, setStudios] = useState<Studio[] | null>(null);
    const [currentStudio, setCurrentStudio] = useState<Studio | null>(null);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchStudios = async () => {
                try {
                    const response = await fetch(`/api/reservation/studios/${storeId}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch studio: ${response.status}`);
                    }

                    const data: Studio[] = await response.json();
                    console.log("fetchしたスタジオデータ（複数）の中身", data);
                    setStudios(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchStudios();
        }
    }, [storeId]);

    useEffect(() => {
        if (studioId && typeof studioId === "string") {
            const fetchStudios = async () => {
                try {
                    const response = await fetch(`/api/reservation/studio/${studioId}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch studio: ${response.status}`);
                    }

                    const data: Studio = await response.json();
                    console.log("fetchしたスタジオデータの中身", data);
                    setCurrentStudio(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchStudios();
        }
    }, [studioId]);

    return <StudioContext.Provider value={{ studios, setStudioId, currentStudio, setCurrentStudio }}>{children}</StudioContext.Provider>;
};

export const useStudio = () => {
    const context = useContext(StudioContext);
    if (!context) {
        throw new Error("useStudio must be used within a StudioProvider");
    }
    return context;
};
