"use client";

import Image from "next/image";
import { Auth, getAdditionalUserInfo, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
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

export const GoogleAuthButton = ({ auth }: Props) => {
    const router = useRouter();
    const provider = new GoogleAuthProvider();
    const pathname = usePathname();

    provider.setCustomParameters({
        prompt: "select_account",
    });

    const handleGoogleSignIn = async () => {
        try {
            const userCredential = await signInWithPopup(auth, provider);
            const isNewUser = getAdditionalUserInfo(userCredential)?.isNewUser;
            const user = userCredential.user;

            const refreshToken = userCredential.user.refreshToken!;
            Cookies.set("refreshToken", refreshToken, cookieOptions);

            if (isNewUser) {
                router.push("/signup/information");
            } else {
                try {
                    const idToken = await getIdTokenByClient();
                    if (!idToken) return;
                    const data = await getUserExists(user.uid, idToken);

                    if (data === null) {
                        router.push("/signup/information");
                        return;
                    }

                    const currentReservationUrl = localStorage.getItem("currentReservationUrl");

                    if (currentReservationUrl) {
                        router.push(currentReservationUrl);
                    } else {
                        router.push("/mypage/profile");
                    }
                } catch (error: unknown) {
                    if (error instanceof Error) {
                        console.error("user error:", error.message);
                        console.error(error.stack);
                    } else {
                        console.error("user unknown error:", error);
                    }
                }

                toast.success("ログインしました。");
            }
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                auth.currentUser?.delete();
                toast.error("Googleログインに失敗しました、\nしばらく経ってからお試しください。");

                if (pathname.startsWith("/login")) {
                    router.push("/login");
                } else {
                    router.push("/signup");
                }
            } else if (error instanceof Error) {
                console.error("Error:", error.message);
                toast.error("エラーが発生しました: " + error.message);
            } else {
                console.error("予期せぬエラー:", error);
                toast.error("予期せぬエラーが発生しました。");
            }
        }
    };

    return (
        <button onClick={handleGoogleSignIn} className="flex items-center justify-center gap-x-[15px] p-[11px] border border-darkGray5 rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
            <Image src="/loginSignup/googleIcon.png" alt="Googleアイコン" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
            <span className="text-[20px] text-black/[0.54]">Googleで続行する</span>
        </button>
    );
};
