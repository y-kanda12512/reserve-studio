"use client";

import React, { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction, useEffect } from "react";
import { ProfileData } from "../profile/types/profileData";
import { UserBasicInfo } from "@/features/entries/user/types";

type MypageContextType = {
    profileData: ProfileData | null;
    patchProfileData: ProfileData | null;
    setPatchProfileData: Dispatch<SetStateAction<ProfileData | null>>;
};

type MypageProviderProps = {
    children: ReactNode;
    userInfo: UserBasicInfo;
};

const MypageContext = createContext<MypageContextType | undefined>(undefined);

export const MypageProvider = ({ children, userInfo }: MypageProviderProps) => {
    const profileData = userInfo;
    const [patchProfileData, setPatchProfileData] = useState<ProfileData | null>(userInfo);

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
