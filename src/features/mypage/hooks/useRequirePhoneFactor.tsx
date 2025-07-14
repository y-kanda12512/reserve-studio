"use client";

import { useEffect } from "react";
import { Auth, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

/**
 * 2 段階認証（電話プロバイダ）が紐付いていないユーザーを
 * 指定 URL へリダイレクトさせるカスタムフック。
 *
 * @param user  ―  useAuthContext() などで取得した Firebase User
 * @param auth  ―  getAuth(app) で取得した Auth インスタンス
 * @param redirectTo ―  リダイレクト先（既定: "/mypage/profile"）
 */
export const useRequirePhoneFactor = (user: User | null | undefined, auth: Auth, redirectTo: string = "/mypage/profile") => {
    const router = useRouter();

    useEffect(() => {
        if (!user) return;

        (async () => {
            await user.reload?.();
            const refreshed = auth.currentUser;

            const hasPhone = !!refreshed?.phoneNumber || refreshed?.providerData.some((p) => p.providerId === "phone");

            if (!hasPhone) {
                toast.error("2段階認証が登録されていません。");
                router.replace(redirectTo);
            }
        })();
    }, [user, auth, router, redirectTo]);
};
