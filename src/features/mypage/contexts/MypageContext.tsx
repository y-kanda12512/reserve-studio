"use client";

import React, { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction, useEffect } from "react";
import { ProfileData } from "../profile/types/profileData";

type MypageContextType = {
    profileData: ProfileData | null;
    setProfileData: Dispatch<SetStateAction<ProfileData | null>>;
};

type MypageProviderProps = {
    children: ReactNode;
};

const MypageContext = createContext<MypageContextType | undefined>(undefined);

export const MypageProvider = ({ children }: MypageProviderProps) => {
    const [profileData, setProfileData] = useState<ProfileData | null>(null);

    useEffect(() => {
        const stored = localStorage.getItem("patchProfileData");

        if (stored) {
            setProfileData(JSON.parse(stored));
        }
    }, []);

    return <MypageContext.Provider value={{ profileData, setProfileData }}>{children}</MypageContext.Provider>;
};

export const useMypageContext = (): MypageContextType => {
    const context = useContext(MypageContext);
    if (!context) {
        throw new Error("useMypageContext must be used within a MypageProvider");
    }
    return context;
};
