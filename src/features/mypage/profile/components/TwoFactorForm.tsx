"use client";

import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ConfirmationResult, getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import { InputFieldLarge } from "@/components/elements/form";
import { z } from "zod";
import { UserBasicInfo } from "@/features/entries/user/types";
import Link from "next/link";
import { toE164Japan } from "@/utils/toE164";

declare global {
    interface Window {
        recaptchaVerifier?: RecaptchaVerifier;
        FIREBASE_APPCHECK_DEBUG_TOKEN?: boolean;
    }
};

type Props = {
    userInfo: UserBasicInfo;
    onSuccess: () => void;
};

export const TwoFactorForm = ({ userInfo, onSuccess }: Props) => {
    const auth = getAuth(app);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [authCode, setAuthCode] = useState("");
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
    const [error, setError] = useState("");
    const { phoneNumber } = userInfo;

    const handleCancelButton = () => {
        router.push("/mypage/profile");
    };

    const sendVerificationCode = async () => {
        setError("");
        const verifier = window.recaptchaVerifier;
        if (!verifier) {
            setError("reCAPTCHA が正しく初期化されていません。");
            return;
        };
        try {
            const result = await signInWithPhoneNumber(auth, toE164Japan(phoneNumber), verifier);
            setConfirmationResult(result);
            alert("認証コードを送信しました。");
        } catch (error) {
            console.error("SMS送信エラー:", error);
            setError("SMSの送信に失敗しました。しばらくしてから再試行してください。");
        };
    };

    const reSend = () => {
        sendVerificationCode();
    };

    useEffect(() => {
        const setupRecaptcha = async () => {
            if (!window.recaptchaVerifier) {
                const verifier = new RecaptchaVerifier(
                    auth,
                    "recaptcha-container",
                    {
                        size: "invisible",
                        callback: (token: any) => {
                            console.log("reCAPTCHA solved, token:", token);
                        },
                        "expired-callback": () => {
                            alert("reCAPTCHA 認証が満了になりました。");
                        },
                    }
                );
                window.recaptchaVerifier = verifier;
                try {
                    await verifier.render();
                    console.log("reCAPTCHA rendered and ready");
                    await sendVerificationCode();
                } catch (err) {
                    console.error("reCAPTCHA render error:", err);
                    setError("reCAPTCHA 失敗しました。");
                };
            } else {
                await sendVerificationCode();
            };
        };
        setupRecaptcha();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!auth.currentUser) return;
        if (!confirmationResult) return;

        try {
            const result = await confirmationResult.confirm(authCode);
            const user = result.user;
            console.log("認証成功:", user);
            alert("認証成功");
            onSuccess();
        } catch (error) {
            setError("認証コードを確認してください。");
        };
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 py-8">
                <h2 className="text-lg font-semibold mb-6">本人確認 認証コード入力</h2>
                <div className="border rounded-md">
                    <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                        <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">電話番号（携帯）</div>
                        <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                            <p className="col-span-2 text-sm text-gray-900">{userInfo.phoneNumber.slice(0, -4) + "****"}</p>
                        </div>
                    </div>
                    <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                        <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">認証コード</div>
                        <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                            <InputFieldLarge type="string" name="phoneNumber" value={authCode} onChange={(e) => setAuthCode(e.target.value)} placeholder="6桁の半角英数" />
                        </div>
                    </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                    認証コードは取得後１０分で無効になります。
                </p>
                {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
                <div className="mt-6 flex justify-center gap-4">
                    <Button
                        intent="cancel"
                        isDisabled={isLoading}
                        onClick={handleCancelButton}
                    >
                        戻る
                    </Button>
                    <Button
                        type="submit"
                        isDisabled={isLoading}
                    >
                        認証する
                    </Button>
                </div>
                <div className="flex justify-center mt-4">
                    <Button className="text-sm text-accent hover:opacity-70" onClick={reSend}>
                        認証コードを再送信する
                    </Button>
                </div>
                <div className="flex justify-center mt-4">
                    <Link href="/privacy" className="text-sm text-accent hover:opacity-70">
                        認証コードが届かない場合（設定方法はこちら）
                    </Link>
                </div>
            </form>
            <div id="recaptcha-container"></div>
        </div>
    );
};
