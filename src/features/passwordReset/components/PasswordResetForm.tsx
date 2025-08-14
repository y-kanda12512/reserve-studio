"use client";

import { getAuth } from "firebase/auth";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useState } from "react";
import { app } from "@/libs/firebase/firebaseConfig";
import { triggerPasswordResetEmail } from "@/features/passwordReset/utils/firebaseResetPassword";
import { FirebaseError } from "firebase/app";
import { InputFieldLarge } from "@/components/elements/form";
import { Button } from "@/components/elements/button";
import { firebaseGetUserByEmail } from "@/libs/firebase/utils/firebaseGetUserByEmail";
import { Spinner } from "@/components/elements/spinner/Spinner";

export const PasswordResetForm = () => {
    const auth = getAuth(app);
    const router = useRouter();
    const [email, setEmail] = useState("");
    const emailSchema = z.string().email("有効なメールアドレスを入力してください");
    const [errorMessageEmail, setErrorMessageEmail] = useState("");
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handlePasswordResetSendEmail = async (e: React.FormEvent) => {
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

        setIsLoading(true);
        try {
            const exists = await firebaseGetUserByEmail(email);
            if (!exists) {
                setErrorMessage("入力したメールアドレスは登録されていません。");
                return;
            }

            await triggerPasswordResetEmail(email, auth);
            router.push("/passwordReset/thanks");
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "auth/invalid-email":
                        setErrorMessage("無効なメールアドレスです。");
                        break;
                    case "auth/user-not-found":
                        setErrorMessage("該当するユーザーが見つかりません。");
                        break;
                    default:
                        setErrorMessage("パスワードリセット中にエラーが発生しました。\nしばらく経ってからお試しください。");
                }
            } else if (error instanceof Error) {
                setErrorMessage("エラーが発生しました: " + error.message);
            } else {
                setErrorMessage("予期せぬエラーが発生しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <p className="mt-[24px] text-center text-[14px] font-semibold lg:text-[24px] lg:mt-[48px]">パスワードリセット</p>
            <div className="mt-[24px] lg:mt-[40px]">
                <div className="mt-[40px] lg:mt-[60px] bg-lightGray">
                    <form onSubmit={handlePasswordResetSendEmail}>
                        <div className="flex flex-col gap-y-4">
                            <div>
                                <InputFieldLarge type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="メールアドレスを入力" error={errorMessageEmail} />
                                <p className="mt-[8px] font-light">例） gio@blastout.com</p>
                            </div>
                        </div>
                        <p className="mt-2 text-textAttention">{errorMessage}</p>
                        <div className="mt-[40px] lg:mt-[24px]">
                            <Button type="submit" isAuthPage={true} isDisabled={isLoading}>
                                メールを送信する
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
            <Spinner isLoading={isLoading} />
        </>
    );
};
