"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { z } from "zod";
import { getAuth } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import Link from "next/link";
import { sendVerificationEmail } from "@/features/signup/utils/firebaseSendSignupEmail";
import { FirebaseError } from "firebase/app";
import { AppleAuthButton, Button, GoogleAuthButton } from "@/components/elements/button";
import { InputFieldLarge } from "@/components/elements/form";
import { firebaseGetUserByEmail } from "../../../libs/firebaseGetUserByEmail";

export const SignupForm = () => {
    const auth = getAuth(app);
    const emailSchema = z.string().email("有効なメールアドレスを入力してください");

    const [email, setEmail] = useState<string>("");
    const [errorMessageEmail, setErrorMessageEmail] = useState<string>("");
    const [errorMessage, setErrorMessage] = useState<string>("");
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

        if (!parsedEmail.success) {
            return;
        }

        try {
            const exists = await firebaseGetUserByEmail(email);
            if (exists) {
                setErrorMessage("このメールアドレスは既に登録されています。");
                return;
            }

            await sendVerificationEmail(email, auth);
            router.push("/signup/thanks");
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                const firebaseErr = error as FirebaseError;
                auth.currentUser?.delete();

                switch (firebaseErr.code) {
                    case "auth/invalid-email":
                        setErrorMessage("無効なメールアドレスです。");
                        break;
                    case "auth/weak-password":
                        setErrorMessage("パスワードが弱すぎます。8文字以上で英数字を含む必要があります。");
                        break;
                    default:
                        setErrorMessage("メール送信中にエラーが発生しました。\nしばらく経ってからお試しください。");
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
                                <InputFieldLarge type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="メールアドレスを入力" error={errorMessageEmail} />
                                <p className="mt-[8px] font-light">例） gio@blastout.com</p>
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
                    <Link href="/login" className="text-accent underline transition-opacity duration-300 ease hover:opacity-70">
                        すでに会員登録のお済の方はこちら
                    </Link>
                </div>
            </div>
        </>
    );
};
