"use client";

import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ConfirmationResult, getAuth, reauthenticateWithPhoneNumber } from "firebase/auth";
import { app } from "@/libs/firebase/firebaseConfig";
import { InputFieldLarge } from "@/components/elements/form";
import { UserBasicInfo } from "@/features/entries/user/types";
import Link from "next/link";
import { z } from "zod";
import { buildRecaptcha } from "@/utils/buildRecaptcha";
import { FirebaseError } from "firebase/app";
import { toast } from "react-toastify";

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
    const phoneNumber = auth.currentUser?.phoneNumber;
    const [cooldown, setCooldown] = useState(0);
    const codeSchema = z.string().regex(/^\d{6}$/, "6桁の数字を入力してください。");

    const handleCancelButton = () => {
        router.push("/mypage/profile");
    };

    const sendVerificationCode = async () => {
        if (cooldown > 0) return;

        try {
            setIsLoading(true);
            setError("");
            const verifier = await buildRecaptcha(auth, "recaptcha-container-stepup");
            const result = await reauthenticateWithPhoneNumber(auth.currentUser!, phoneNumber!, verifier);
            setConfirmationResult(result);
            setCooldown(60);
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "auth/too-many-requests":
                        setError("リクエストが多すぎます。しばらく待って再試行してください。");
                        break;
                    case "auth/invalid-app-credential":
                        setError("reCAPTCHA 検証に失敗しました。設定を確認してください。");
                        break;
                    case "auth/invalid-phone-number":
                        setError("電話番号の形式が正しくありません。");
                        break;
                    default:
                        console.error("[FirebaseError: sendVerificationCode]", error);
                        setError("SMS の送信に失敗しました。時間をおいて再試行してください。");
                }
            } else {
                console.error("[Unknown error: sendVerificationCode]", error);
                setError("予期しないエラーが発生しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (cooldown === 0) return;
        const id = setInterval(() => setCooldown((c) => c - 1), 1000);
        return () => clearInterval(id);
    }, [cooldown]);

    const reSend = () => {
        sendVerificationCode();
    };

    useEffect(() => {
        sendVerificationCode();

        return () => {
            window.recaptchaVerifier?.clear();
            delete window.recaptchaVerifier;
        };
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const parsed = codeSchema.safeParse(authCode);
        if (!parsed.success) {
            setError(parsed.error.issues[0].message);
            return;
        }

        if (!auth.currentUser || !confirmationResult) return;

        try {
            await confirmationResult.confirm(parsed.data);
            toast.success("認証が完了しました。");
            onSuccess();
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "auth/invalid-verification-code":
                        setError("認証コードが正しくありません。");
                        break;
                    case "auth/code-expired":
                        setError("認証コードの有効期限が切れています。再送信してください。");
                        break;
                    default:
                        console.error("[FirebaseError: confirm]", error);
                        setError("認証に失敗しました。もう一度お試しください。");
                }
            } else {
                console.error("[Unknown error: confirm]", error);
                setError("予期しないエラーが発生しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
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
                            <InputFieldLarge value={authCode} onChange={(e) => setAuthCode(e.target.value)} placeholder="123456" />
                        </div>
                    </div>
                </div>
                <p className="mt-2">
                    認証コードを送信しました。
                    <br />
                    認証コードの有効期限は10分です。
                </p>
                {error && <p className="text-red-500 text-sm my-2">{error}</p>}
                <div className="mt-6 flex justify-center gap-4">
                    <Button intent="cancel" isDisabled={isLoading} onClick={handleCancelButton}>
                        戻る
                    </Button>
                    <Button type="submit" isDisabled={isLoading}>
                        認証する
                    </Button>
                </div>
                <div className="flex justify-center mt-4">
                    <Button className="text-accent transition-opacity duration-300 cursor-pointer hover:opacity-70" onClick={reSend} isDisabled={cooldown > 0 || isLoading}>
                        {cooldown > 0 ? `${cooldown} 秒後に再送可` : "認証コードを再送信する"}
                    </Button>
                </div>
                <p className="mt-4 text-center">
                    認証コードが届かない場合は
                    <Link href="/contact" target="_blank" className="text-accent transition-opacity duration-300 hover:opacity-70">
                        こちら
                    </Link>
                    からお問い合わせください。
                </p>
            </form>
            <div id="recaptcha-container-stepup"></div>
        </>
    );
};
