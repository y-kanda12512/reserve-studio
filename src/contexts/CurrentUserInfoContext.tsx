"use client";

import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { app } from "@/libs/firebaseConfig";
import { buildQueryString } from "@/utils/buildQueryString";
import { getAuth } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";

type CurrentUserInfoContext = {
    currentUserInfo?: UserBasicInfo;
};

const CurrentUserInfoContext = createContext<CurrentUserInfoContext | undefined>(undefined);

export const CurrentUserInfoProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentUserInfo, setCurrentUserInfo] = useState<UserBasicInfo>();
    const auth = getAuth(app);

    const initialQueryParams = {
        fields: ["id", "string", "password", "phoneNumber", "firstName", "lastName", "firstNameKana", "lastNameKana", "gender", "dateOfBirth", "postalCode", "prefectureCode", "city", "streetAddress", "building", "newsletterFlag", "isTwoFactorEnabled"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        const fetchUser = async () => {
            if (auth.currentUser?.uid) {
                try {
                    const data: UserBasicInfo = await getUser(auth.currentUser?.uid, qs);

                    setCurrentUserInfo(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            }
        };

        fetchUser();
    }, [auth, qs]);

    return <CurrentUserInfoContext.Provider value={{ currentUserInfo }}>{children}</CurrentUserInfoContext.Provider>;
};

export const useCurrentUserInfo = () => {
    const context = useContext(CurrentUserInfoContext);
    if (!context) {
        throw new Error("useCurrentUserInfo must be used within a useCurrentUserInfoProvider");
    }
    return context;
};
