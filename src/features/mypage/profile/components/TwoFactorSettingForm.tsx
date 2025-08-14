"use client";

import { Button } from "@/components/elements/button";
import { InputFieldLarge } from "@/components/elements/form";
import { Spinner } from "@/components/elements/spinner/Spinner";
import { app } from "@/libs/firebase/firebaseConfig";
import { buildRecaptcha } from "@/utils/buildRecaptcha";
import { toE164Japan } from "@/utils/toE164";
import { FirebaseError } from "firebase/app";
import { getAuth, PhoneAuthProvider } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";

export const TwoFactorSettingForm = () => {
    const auth = getAuth(app);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [error, setError] = useState("");
    const phoneNumberSchema = z.string().regex(/^\d{10,11}$/, "有効な電話番号を入力してください");

    const handleCancelButton = () => {
        router.push("/mypage/profile");
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        const parsedPhoneNumber = phoneNumberSchema.safeParse(phoneNumber);
        if (!parsedPhoneNumber.success) {
            setError(parsedPhoneNumber.error.issues[0].message);
            return;
        } else {
            setError("");
        }

        setIsLoading(true);
        try {
            const phoneE164 = toE164Japan(parsedPhoneNumber.data!);
            const verifier = await buildRecaptcha(auth, "recaptcha-container-setup");
            const provider = new PhoneAuthProvider(auth);
            const verificationId = await provider.verifyPhoneNumber(phoneE164, verifier);

            router.push(`/mypage/profile/twoFactorSetting/verify?verificationId=${verificationId}&phoneNumber=${encodeURIComponent(phoneNumber)}`);
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "auth/invalid-phone-number":
                        setError("電話番号の形式が正しくありません。");
                        break;
                    case "auth/too-many-requests":
                        setError("リクエストが多すぎます。しばらく待って再試行してください。");
                        break;
                    case "auth/invalid-app-credential":
                        setError("reCAPTCHA 検証に失敗しました。ネットワークと設定を確認してください。");
                        break;
                    default:
                        setError("SMS の送信に失敗しました。");
                }
            } else {
                setError("予期しないエラーが発生しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <form onSubmit={handleSend} className="mx-auto py-10">
                <h2 className="text-lg font-semibold mb-4">2段階認証の登録</h2>
                <div className="border rounded-md">
                    <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                        <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">2段階認証の電話番号</div>
                        <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                            <InputFieldLarge type="tel" name="phone" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="08012345678" />
                        </div>
                    </div>
                </div>
                {error && <p className="text-red-500 text-sm my-2">{error}</p>}
                <div className="mt-6 flex justify-center gap-4">
                    <Button intent="cancel" onClick={handleCancelButton} isDisabled={isLoading}>
                        戻る
                    </Button>
                    <Button type="submit" isDisabled={isLoading}>
                        SMSを送信
                    </Button>
                </div>
                <div id="recaptcha-container-setup" />
            </form>
            <Spinner isLoading={isLoading} />
        </>
    );
};
