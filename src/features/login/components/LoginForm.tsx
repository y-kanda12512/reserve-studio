"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { z } from "zod";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import Link from "next/link";
import { FirebaseError } from "firebase/app";
import Cookies from "js-cookie";
import { cookieOptions } from "@/utils/cookieOptions";
import { getUser, patchUser } from "@/features/entries/user/api";
import { AppleAuthButton, Button, GoogleAuthButton } from "@/components/elements/button";
import { InputFieldLarge } from "@/components/elements/form";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { toast } from "react-toastify";

export const LoginForm = () => {
    const auth = getAuth(app);
    const emailSchema = z.string().email("有効なメールアドレスを入力してください");

    const passwordSchema = z
        .string()
        .min(8, "パスワードは8文字以上で入力してください")
        .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, "英字と数字を含む必要があります");

    const [email, setEmail] = useState<string>("");
    const [errorMessageEmail, setErrorMessageEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [errorMessagePassword, setErrorMessagePassword] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string>("");
    const router = useRouter();

    useEffect(() => {
        const passwordResetEmail = window.localStorage.getItem("passwordResetEmail");

        if (passwordResetEmail) {
            window.localStorage.removeItem("passwordResetEmail");
        }
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const parsedEmail = emailSchema.safeParse(email);
        if (!parsedEmail.success) {
            setErrorMessageEmail(parsedEmail.error.issues[0].message);
        } else {
            setErrorMessageEmail("");
        }

        const parsedPassword = passwordSchema.safeParse(password);
        if (!parsedPassword.success) {
            setErrorMessagePassword(parsedPassword.error.issues[0].message);
        } else {
            setErrorMessagePassword("");
        }

        if (!parsedEmail.success || !parsedPassword.success) {
            return;
        }

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            if (!userCredential.user.emailVerified) {
                await signOut(auth);
                alert("メール認証が完了していません。認証メールのリンクをクリックしてください。");
                return;
            }

            const user = userCredential.user;
            const refreshToken = user.refreshToken;
            Cookies.set("refreshToken", refreshToken, cookieOptions);

            try {
                const data = await getUser(user.uid);

                if (data === null) {
                    router.push("/signup/information");
                    return;
                }

                const idToken = await getIdTokenByClient();

                try {
                    if (idToken && data.email && data.email !== user.email) {
                        await patchUser(user.uid, { email: user.email }, idToken);
                    }
                } catch (error: unknown) {
                    if (error instanceof Error) {
                        console.error("user error:", error.message);
                    }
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
            toast.success("ログインに成功しました。");
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                const firebaseErr = error as FirebaseError;

                switch (firebaseErr.code) {
                    case "auth/invalid-credential":
                        setErrorMessage("メールアドレス、またはパスワードが間違ってます。");
                        break;
                    case "auth/user-not-found":
                        setErrorMessage("ユーザーが見つかりません。");
                        break;
                    case "auth/wrong-password":
                        setErrorMessage("パスワードが正しくありません。");
                        break;
                    default:
                        setErrorMessage("ログイン中にエラーが発生しました。\nしばらく経ってからお試しください。");
                }
            } else if (error instanceof Error) {
                console.error("Error:", error.message);
                setErrorMessage("エラーが発生しました: " + error.message);
            } else {
                console.error("予期せぬエラー:", error);
                setErrorMessage("予期せぬエラーが発生しました。");
            }
        }
    };

    return (
        <>
            <p className="mt-[24px] text-center text-[14px] font-semibold lg:text-[24px] lg:mt-[48px]">ログイン</p>
            <div className="mt-[24px] lg:mt-[40px]">
                <div className="flex flex-col gap-y-[20px] font-semibold lg:gap-y-[24px]">
                    <GoogleAuthButton auth={auth} />
                    <AppleAuthButton auth={auth} />
                </div>
                <p className="mt-[40px] text-center relative lg:mt-[60px] before:content-[''] before:absolute before:top-1/2 before:left-0 before:w-[calc((139/354)*100%)] before:h-[1px] before:bg-darkGray5 before:-translate-y-1/2 after:content-[''] after:absolute after:top-1/2 after:right-0 after:w-[calc((139/354)*100%)] after:h-[1px] after:bg-darkGray5 after:-translate-y-1/2 lg:before:left-[-40px] lg:after:right-[-40px]">
                    または
                </p>
                <div className="mt-[40px] lg:mt-[60px]">
                    <form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-y-4">
                            <div>
                                <InputFieldLarge type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="メールアドレスを入力" error={errorMessageEmail} />
                                <p className="mt-[8px] font-light">例） gio@blastout.com</p>
                            </div>
                            <div>
                                <InputFieldLarge type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="パスワードを入力" error={errorMessagePassword} />
                            </div>
                        </div>
                        <p className="mt-2 text-textAttention">{errorMessage}</p>
                        <div className="mt-[40px] lg:mt-[24px]">
                            <Button type="submit" isAuthPage={true}>
                                次へ
                            </Button>
                        </div>
                    </form>
                </div>
                <div className="flex flex-col items-center gap-y-[24px] mt-[40px] lg:gap-y-[20px]">
                    <Link href="/passwordReset" className="text-accent underline transition-opacity duration-300 ease hover:opacity-70">
                        パスワードを忘れた方はこちら
                    </Link>
                    <Link href="/signup" className="text-accent underline transition-opacity duration-300 ease hover:opacity-70">
                        新規会員登録はこちら
                    </Link>
                </div>
            </div>
        </>
    );
};
