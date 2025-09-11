"use client";

import Image from "next/image";
import { Auth, getAdditionalUserInfo, OAuthProvider, signInWithPopup } from "firebase/auth";
import { usePathname, useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import Cookies from "js-cookie";
import { cookieOptions } from "@/utils/cookieOptions";
import { getUserExists } from "@/features/entries/user/api";
import { toast } from "react-toastify";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";

type Props = {
    auth: Auth;
};

export const AppleAuthButton = ({ auth }: Props) => {
    const router = useRouter();
    const provider = new OAuthProvider("apple.com");
    const pathname = usePathname();

    provider.setCustomParameters({
        prompt: "select_account",
    });

    const handleClick = async () => {
        try {
            const userCredential = await signInWithPopup(auth, provider);
            const isNewUser = getAdditionalUserInfo(userCredential)?.isNewUser;
            const user = userCredential.user;

            const refreshToken = userCredential.user.refreshToken!;
            Cookies.set("refreshToken", refreshToken, cookieOptions);

            if (isNewUser) {
                router.push("/signup/information");
                return;
            }

            const idToken = await getIdTokenByClient();
            if (!idToken) return;
            const data = await getUserExists(user.uid, idToken);

            if (data === null) {
                toast.warning("会員情報が入力されていません\n会員情報を登録してください");
                router.push("/signup/information");
                return;
            }

            // 予約ステップの途中でログイン画面に遷移していた場合は途中から再開するように画面遷移
            const currentReservationUrl = localStorage.getItem("currentReservationUrl");
            if (currentReservationUrl) {
                router.push(currentReservationUrl);
            } else {
                await new Promise((resolve) => setTimeout(resolve, 500));
                router.push("/mypage/profile");
            }

            toast.success("ログインしました。");
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                toast.error("Appleログインに失敗しました、\nしばらく経ってからお試しください。");

                if (pathname.startsWith("/login")) {
                    router.push("/login");
                } else {
                    router.push("/signup");
                }
            } else {
                toast.error("予期せぬエラーが発生しました。");
            }
        }
    };

    return (
        <button onClick={handleClick} className="flex items-center justify-center gap-x-[15px] p-[11px] bg-black border border-black rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
            <Image src="/loginSignup/appleIcon.png" alt="" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
            <span className="text-white text-[20px]">Appleで続行する</span>
        </button>
    );
};
