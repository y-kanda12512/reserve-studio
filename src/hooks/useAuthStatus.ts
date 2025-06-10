import { app } from "@/libs/firebaseConfig";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export const useAuthStatus = () => {
    const auth = getAuth(app);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (!user) {
                alert("ログインしてください");
                router.push("/login");
            }
        });

        return () => {
            unsubscribe();
        };
    }, [auth, router]);
};
