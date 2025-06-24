"use client";

import Link from "next/link";
import { app } from "@/libs/firebaseConfig";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { applyActionCode, getAuth, onAuthStateChanged } from "firebase/auth";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { patchUser } from "@/features/entries/user/api";

export const ChangeSuccessComponent = ({ label }: { label: string }) => {
    const search = useSearchParams();
    console.log(search);
    const router = useRouter();
    const [error, setError] = useState("");
    const auth = getAuth(app);
    console.log(auth);

    useEffect(() => {
        const oobCode = search.get("oobCode");
        if (!oobCode) {
            setError("パラメータが不正です");
            return;
        };
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!user) {
                setError("再ログインが必要です");
                return;
            };
            try {
                // await applyActionCode(auth, oobCode);
                const idToken = await user.getIdToken(true);
                await patchUser(user.uid, idToken, { email: user.email });
                // router.replace("/mypage/mailChange/complete");
            } catch (e) {
                setError("メールアドレス更新に失敗しました");
            };
        });
        return () => unsubscribe();
    }, [search, router]);
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-lg font-semibold mb-4">
                {label}の更新が完了しました。
            </h1>
            <Link href="/mypage/profile">
                <span className="text-blue-600 hover:underline text-sm">
                    会員情報へ戻る
                </span>
            </Link>
        </div>
    );
};
