"use client";

import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, User } from "@firebase/auth";
import { app } from "@/libs/firebaseConfig";

type AuthUserHook = {
    user: User | null | undefined;
    isLoading: boolean;
};

export const useAuthUser = (): AuthUserHook => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const auth = getAuth(app);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user);
            setIsLoading(false);
        });

        return unsubscribe;
    }, [auth]);

    return { user, isLoading };
};
