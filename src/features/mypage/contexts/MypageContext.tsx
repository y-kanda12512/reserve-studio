"use client";

import React, { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction, useEffect } from "react";
import { ProfileData, PatchPofileData } from "@/features/entries/user/types";

type MypageContextType = {
    profileData: ProfileData | null;
    patchProfileData: PatchPofileData | null;
    setPatchProfileData: Dispatch<SetStateAction<PatchPofileData | null>>;
};

type MypageProviderProps = {
    children: ReactNode;
    profileData: ProfileData;
};

const MypageContext = createContext<MypageContextType | undefined>(undefined);

export const MypageProvider = ({ children, profileData }: MypageProviderProps) => {
    const [patchProfileData, setPatchProfileData] = useState<PatchPofileData | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem("patchProfileData");

        if (stored) {
            setPatchProfileData(JSON.parse(stored));
        }
    }, []);

    return <MypageContext.Provider value={{ profileData, patchProfileData, setPatchProfileData }}>{children}</MypageContext.Provider>;
};

export const useMypageContext = (): MypageContextType => {
    const context = useContext(MypageContext);
    if (!context) {
        throw new Error("useMypageContext must be used within a MypageProvider");
    }
    return context;
};
