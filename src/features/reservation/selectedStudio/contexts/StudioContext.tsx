"use client";

import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { Studio } from "@/types/studio";
import { useParams } from "next/navigation";

type StudioContextType = {
    currentStudio: Studio | null;
};

const StudioContext = createContext<StudioContextType | undefined>(undefined);

export const StudioProvider = ({ children }: { children: React.ReactNode }) => {
    const { studioId } = useParams();
    const [currentStudio, setCurrentStudio] = useState<Studio | null>(null);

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

    return <StudioContext.Provider value={{ currentStudio }}>{children}</StudioContext.Provider>;
};

export const useStudio = () => {
    const context = useContext(StudioContext);
    if (!context) {
        throw new Error("useStudio must be used within a StudioProvider");
    }
    return context;
};
