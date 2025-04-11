"use client";

import { GoogleAuthButton } from "@/components/elements/auth/GoogleAuthButton";
import { AuthPasswordInput } from "@/components/elements/auth/AuthPasswordInput";
import { AuthEmailInput } from "@/components/elements/auth/AuthEmailInput";
import { AppleAuthButton } from "@/components/elements/auth/AppleAuthButton";
import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { z } from "zod";
import { getAuth } from "firebase/auth";
import { app } from "@/libs/FirebaseConfig";
import Link from "next/link";
import { sendVerificationEmail } from "@/features/signup/utils/firebaseSendSignupEmail";

export const SignupForm = () => {
    const auth = getAuth(app);
    const emailSchema = z.string().email("有効なメールアドレスを入力してください");
    const passwordSchema = z
        .string()
        .min(8, "パスワードは8文字以上で入力してください")
        .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, "英字と数字を含む必要があります");

    const [email, setEmail] = useState("");
    const [errorMessageEmail, setErrorMessageEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessagePassword, setErrorMessagePassword] = useState("");
    const router = useRouter();

    useEffect(() => {
        const storedEmail = window.localStorage.getItem("emailForSignIn");

        if (storedEmail) {
            window.localStorage.removeItem("emailForSignIn");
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
            await sendVerificationEmail(email, password, auth);
            router.push("/signup/thanks");
        } catch (error: any) {
            auth.currentUser?.delete();
            console.error("メール送信エラー:", error);
            if (error.code === "auth/email-already-in-use") {
                alert("このメールアドレスは既に登録されています。");
            } else if (error.code === "auth/invalid-email") {
                alert("無効なメールアドレスです。");
            } else if (error.code === "auth/weak-password") {
                alert("パスワードが弱すぎます。8文字以上で英数字を含む必要があります。");
            } else {
                alert("メール送信中にエラーが発生しました。\nしばらく経ってからお試しください。");
            }
        }
    };

    return (
        <>
            <p className="mt-[24px] text-center text-[14px] font-semibold lg:text-[24px] lg:mt-[48px]">新規登録</p>
            <div className="mt-[24px] lg:mt-[40px]">
                <div className="flex flex-col gap-y-[20px] font-semibold lg:gap-y-[24px]">
                    <GoogleAuthButton auth={auth}></GoogleAuthButton>
                    <AppleAuthButton auth={auth}></AppleAuthButton>
                </div>
                <div className="mt-[40px] lg:mt-[60px] bg-lightGray">
                    <form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-y-4">
                            <div>
                                <AuthEmailInput setEmail={setEmail} />
                                <p className="mt-[8px] font-light">例） gio@blastout.com</p>
                                {errorMessageEmail && <p className="mt-[8px] text-sm text-red-600">{errorMessageEmail}</p>}
                            </div>
                            <div>
                                <AuthPasswordInput setPassword={setPassword} />
                                {errorMessagePassword && <p className="mt-[8px] text-sm text-red-600">{errorMessagePassword}</p>}
                            </div>
                        </div>
                        <div className="mt-[40px] lg:mt-[24px]">
                            <Button type="submit" isAuthPage={true}>
                                次へ
                            </Button>
                        </div>
                    </form>
                </div>
                <div className="flex flex-col items-center gap-y-[24px] mt-[40px] lg:gap-y-[20px]">
                    <Link href="/login" className="text-accent underline transition-opacity duration-300 ease hover:opacity-70">
                        すでに会員登録のお済の方はこちら
                    </Link>
                </div>
            </div>
        </>
    );
};
