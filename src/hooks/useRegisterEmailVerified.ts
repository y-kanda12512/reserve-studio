"use client";

import { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { app } from "@/libs/FirebaseConfig";

export function useAuthStatus() {
    const auth = getAuth(app);
    const [email, setEmail] = useState("");
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setEmail(currentUser.email || "");
                window.localStorage.removeItem("emailForSignIn");
                console.log("ユーザーが認証されました", currentUser);

                if (!currentUser.emailVerified) {
                    alert("メール認証が完了していません。認証メール内のリンクをクリックしてください。");
                }
            } else {
                console.log("ユーザーが未認証です");
                router.push("/signup");
            }
        });
        return () => unsubscribe();
    }, [auth, router]);

    return { email };
}
