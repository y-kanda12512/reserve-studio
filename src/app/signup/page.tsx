"use client";

import { AppleAuthButton } from "@/components/elements/auth/AppleAuthButton";
import { AuthEmailInput } from "@/components/elements/auth/AuthEmailInput";
import { GoogleAuthButton } from "@/components/elements/auth/GoogleAuthButton";
import { Button } from "@/components/elements/button/Button";
import { sendVerificationEmail } from "@/utils/firebaseSendEmail";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";

const emailSchema = z.string().email("有効なメールアドレスを入力してください");

export default function SignupPage() {
    const [email, setEmail] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const parsed = emailSchema.safeParse(email);
        if (!parsed.success) {
            setErrorMessage(parsed.error.issues[0].message);
            return;
        }
        setErrorMessage("");

        try {
            await sendVerificationEmail(email);
            router.push("/signup/thanks");
        } catch (error) {
            console.error("メール送信エラー:", error);
            alert("メール送信中にエラーが発生しました。");
        }
    };

    return (
        <div className="py-[136px]">
            <div className="w-full mx-auto px-[20px] max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <h1>
                    <Image src="/loginSignup/blastOutLogoBlack.png" alt="BlastOut" width={239} height={72} className="w-[239px] h-[72px] object-contain lg:w-[426px] lg:h-[128px] mx-auto" />
                </h1>
                <p className="mt-[24px] text-center text-[14px] font-semibold lg:text-[24px] lg:mt-[48px]">登録方法を選択</p>
                <div className="mt-[24px] lg:mt-[40px]">
                    <div className="flex flex-col gap-y-[20px] font-semibold lg:gap-y-[24px]">
                        <GoogleAuthButton onClick={() => {}}></GoogleAuthButton>
                        <AppleAuthButton onClick={() => {}}></AppleAuthButton>
                    </div>
                    <p className="mt-[40px] text-center relative lg:mt-[60px] before:content-[''] before:absolute before:top-1/2 before:left-0 before:w-[calc((139/354)*100%)] before:h-[1px] before:bg-darkGray5 before:-translate-y-1/2 after:content-[''] after:absolute after:top-1/2 after:right-0 after:w-[calc((139/354)*100%)] after:h-[1px] after:bg-darkGray5 after:-translate-y-1/2 lg:before:left-[-40px] lg:after:right-[-40px]">または</p>
                    <div className="mt-[40px] lg:mt-[60px]">
                        <form onSubmit={handleSubmit}>
                            <div>
                                <AuthEmailInput setEmail={setEmail} />
                                <p className="mt-[8px] font-light">例） gio@blastout.com</p>
                                {errorMessage && <p className="mt-[8px] text-sm text-red-600">{errorMessage}</p>}
                            </div>
                            <div className="mt-[24px]">
                                <Button type="submit" isAuthPage={true}>
                                    次へ
                                </Button>
                            </div>
                        </form>
                    </div>
                    <div className="flex flex-col items-center gap-y-[24px] mt-[40px] lg:gap-y-[20px]">
                        <a href="" className="text-accent underline transition-opacity duration-300 ease hover:opacity-70">
                            パスワードを忘れた方はこちら
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
