"use client";

import { useAuthContext } from "@/contexts/AuthProvider";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export const AuthRedirectLogin = () => {
    const { user } = useAuthContext();
    const router = useRouter();

    useEffect(() => {
        if (user === null) {
            const hasUserIdCookie = typeof document !== "undefined" && document.cookie.includes("userId=");
            if (!hasUserIdCookie) {
                router.replace("/login");
            }
        }
    }, [user, router]);

    return null;
};
