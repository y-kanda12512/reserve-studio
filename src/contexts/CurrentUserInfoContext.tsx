"use client";

import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { app } from "@/libs/firebaseConfig";
import { buildQueryString } from "@/utils/buildQueryString";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";

type CurrentUserInfoContext = {
    currentUserInfo?: UserBasicInfo;
};

const CurrentUserInfoContext = createContext<CurrentUserInfoContext | undefined>(undefined);

export const CurrentUserInfoProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentUserInfo, setCurrentUserInfo] = useState<UserBasicInfo>();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const auth = getAuth(app);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user?.uid) {
                const initialQueryParams = {
                    fields: ["id", "email", "password", "phoneNumber", "firstName", "lastName", "firstNameKana", "lastNameKana", "gender", "dateOfBirth", "postalCode", "prefectureCode", "city", "streetAddress", "building", "newsletterFlag", "isTwoFactorEnabled"],
                };
                const qs = buildQueryString(initialQueryParams);

                try {
                    const data: UserBasicInfo = await getUser(user.uid, qs);
                    console.log("fetchしたユーザーデータの中身", data);
                    setCurrentUserInfo(data);
                } catch (e) {
                    console.log(e instanceof Error ? e.message : "Unknown error");
                }
            }
            setIsLoading(true);
        });

        return () => {
            unsubscribe();
        };
    }, [auth]);

    if (!isLoading) {
        return <div>認証状態を確認中…</div>;
    }

    return <CurrentUserInfoContext.Provider value={{ currentUserInfo }}>{children}</CurrentUserInfoContext.Provider>;
};

export const useCurrentUserInfo = () => {
    const context = useContext(CurrentUserInfoContext);
    if (!context) {
        throw new Error("useCurrentUserInfo must be used within a useCurrentUserInfoProvider");
    }
    return context;
};
