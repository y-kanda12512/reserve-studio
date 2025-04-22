"use client";

import { Button } from "@/components/elements/button/Button";
import { AuthLayout } from "@/components/layouts/AuthLayout";
import { getAuth } from "firebase/auth";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useState } from "react";
import { app } from "@/libs/FirebaseConfig";
import { triggerPasswordResetEmail } from "@/features/passwordReset/firebaseResetPassword";
import { AuthEmailInput } from "@/components/elements/auth/AuthEmailInput";

export default function PasswordResetPage() {
    const auth = getAuth(app);
    const router = useRouter();
    const [email, setEmail] = useState("");
    const emailSchema = z.string().email("有効なメールアドレスを入力してください");
    const [errorMessageEmail, setErrorMessageEmail] = useState("");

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

        try {
            console.log("入力したメールはこちら", email);
            await triggerPasswordResetEmail(email, auth);
            router.push("/passwordReset/thanks");
        } catch (error: any) {
            if (error.code === "auth/invalid-email") {
                alert("無効なメールアドレスです。");
            } else if (error.code === "auth/user-not-found") {
                alert("該当するユーザーが見つかりません。");
            } else {
                console.log(error);
                alert("パスワードリセット中にエラーが発生しました。\nしばらく経ってからお試しください。");
            }
        }
    };

    return (
        <AuthLayout>
            <p className="mt-[24px] text-center text-[14px] font-semibold lg:text-[24px] lg:mt-[48px]">パスワードリセット</p>
            <div className="mt-[24px] lg:mt-[40px]">
                <div className="mt-[40px] lg:mt-[60px] bg-lightGray">
                    <form onSubmit={handlePasswordResetSendEmail}>
                        <div className="flex flex-col gap-y-4">
                            <div>
                                <AuthEmailInput setEmail={setEmail} />
                                <p className="mt-[8px] font-light">例） gio@blastout.com</p>
                                {errorMessageEmail && <p className="mt-[8px] text-sm text-red-600">{errorMessageEmail}</p>}
                            </div>
                        </div>
                        <div className="mt-[40px] lg:mt-[24px]">
                            <Button type="submit" isAuthPage={true}>
                                メールを送信する
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthLayout>
    );
}
