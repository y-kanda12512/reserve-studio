"use client";

import { useAuthContext } from "@/contexts/AuthProvider";
import { redirect } from "next/navigation";

export const AuthRedirectLogin = () => {
    const { user } = useAuthContext();
    if (!user) return redirect("/login");
    return null;
};
