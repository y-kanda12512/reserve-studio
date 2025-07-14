"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { User } from "@firebase/auth";
import { getAuth, onAuthStateChanged } from "@firebase/auth";
import { destroyCookie, setCookie } from "nookies";
import { getIdToken } from "firebase/auth";
import { app } from "@/libs/firebase/firebaseConfig";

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
    const [user, setUser] = useState<GlobalAuthState>(initialState);

    useEffect(() => {
        const auth = getAuth(app);
        const oneHourLater = Date.now() + 60 * 60 * 1_000;
        const cookieOpt = {
            path: "/",
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        };
        return onAuthStateChanged(auth, async (user) => {
            if (user) {
                setCookie(null, "userId", user.uid, cookieOpt);

                const idToken = await getIdToken(user);
                setCookie(null, "idToken", idToken, cookieOpt);
                setCookie(null, "tokenExpired", String(oneHourLater), cookieOpt);
                setCookie(null, "refreshToken", user.refreshToken ?? "", cookieOpt);
            } else {
                destroyCookie(null, "userId", cookieOpt);
                destroyCookie(null, "idToken", cookieOpt);
                destroyCookie(null, "tokenExpired", cookieOpt);
                destroyCookie(null, "refreshToken", cookieOpt);
            }

            setUser({ user });
            setLoading(false);
        });
    }, []);

    return <AuthContext.Provider value={user}>{!loading && children}</AuthContext.Provider>;
};

export const useAuthContext = () => useContext(AuthContext);
