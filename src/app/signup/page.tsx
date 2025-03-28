"use client";

import { AppleAuthButton } from "@/components/elements/auth/AppleAuthButton";
import { AuthEmailInput } from "@/components/elements/auth/AuthEmailInput";
import { GoogleAuthButton } from "@/components/elements/auth/GoogleAuthButton";
import { Button } from "@/components/elements/button/Button";

import Image from "next/image";
import { useState } from "react";

export default function SignupPage() {
    const [email, setEmail] = useState("");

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
                        <div>
                            <AuthEmailInput setEmail={setEmail} />
                            <p className="mt-[8px] font-light">例） gio@blastout.com</p>
                        </div>
                        <div className="mt-[24px]">
                            <Button isAuthPage={true}>次へ</Button>
                        </div>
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
