"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import type { User } from "@firebase/auth";
import { getAuth, onAuthStateChanged } from "@firebase/auth";
import { destroyCookie, setCookie } from "nookies";
import { getIdToken } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";

export type GlobalAuthState = {
    user: User | null | undefined;
};
const initialState: GlobalAuthState = {
    user: undefined,
};
const AuthContext = createContext<GlobalAuthState>(initialState);

type Props = { children: ReactNode };

export const AuthProvider = ({ children }: Props) => {
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState<GlobalAuthState>(initialState);

    useEffect(() => {
        const auth = getAuth(app);
        const date = new Date();
        date.setHours(date.getHours() + 1);

        return onAuthStateChanged(auth, (user) => {
            setUsers({
                user,
            });
            destroyCookie(null, "userID");
            setCookie(null, "userID", user?.uid ?? "");
            if (auth.currentUser)
                getIdToken(auth.currentUser).then((id) => {
                    destroyCookie(null, "idToken");
                    destroyCookie(null, "tokenExpired");
                    destroyCookie(null, "refreshToken");

                    setCookie(null, "idToken", id);
                    setCookie(null, "tokenExpired", date.toLocaleString());
                    setCookie(null, "refreshToken", user?.refreshToken === undefined ? "" : user?.refreshToken);
                });
            setLoading(false);
        });
    }, []);

    return <AuthContext.Provider value={users}>{!loading && children}</AuthContext.Provider>;
};

export const useAuthContext = () => useContext(AuthContext);
