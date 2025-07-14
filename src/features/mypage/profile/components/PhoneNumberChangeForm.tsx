"use client";

import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getAuth, PhoneAuthProvider } from "firebase/auth";
import { app } from "@/libs/firebase/firebaseConfig";
import { InputReverification } from "./InputReverificationForm";
import { InputFieldLarge } from "@/components/elements/form";
import { z } from "zod";
import { UserBasicInfo } from "@/features/entries/user/types";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { TwoFactorForm } from "./TwoFactorForm";
import { toE164Japan } from "@/utils/toE164";
import { buildRecaptcha } from "@/utils/buildRecaptcha";
import { FirebaseError } from "firebase/app";
import { useAuthContext } from "@/contexts/AuthProvider";
import { useRequirePhoneFactor } from "../../hooks/useRequirePhoneFactor";

type Props = {
    userInfo: UserBasicInfo;
};

export const PhoneNumberChangeForm = ({ userInfo }: Props) => {
    const auth = getAuth(app);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isReverification, setIsReverification] = useState(false);
    const [isTwoFactor, setIsTwoFactor] = useState(false);
    const [newPhoneNumber, setNewPhoneNumber] = useState("");
    const [error, setError] = useState("");
    const phoneNumberSchema = z.string().regex(/^\d{10,11}$/, "有効な電話番号を入力してください");
    const { user } = useAuthContext();
    useRequirePhoneFactor(user, auth);

    const handleCancelButton = () => {
        router.push("/mypage/profile");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!auth.currentUser) return;

        const parsedPhoneNumber = phoneNumberSchema.safeParse(newPhoneNumber);
        if (!parsedPhoneNumber.success) {
            setError(parsedPhoneNumber.error.issues[0].message);
            return;
        } else {
            setError("");
        }

        const idToken = await getIdTokenByClient();
        if (!idToken) return;

        try {
            setIsLoading(true);
            const phoneE164 = toE164Japan(parsedPhoneNumber.data!);
            const verifier = await buildRecaptcha(auth, "recaptcha-container-change");
            const provider = new PhoneAuthProvider(auth);
            const verificationId = await provider.verifyPhoneNumber(phoneE164, verifier);

            router.push(`/mypage/profile/phoneNumberChange/verify?verificationId=${verificationId}&phoneNumber=${encodeURIComponent(newPhoneNumber)}`);
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "auth/credential-already-in-use":
                        setError("その電話番号は別のアカウントで使用されています。");
                        break;
                    case "auth/invalid-verification-code":
                        setError("認証コードが正しくありません。");
                        break;
                    case "auth/too-many-requests":
                        setError("リクエストが多すぎます。しばらく待ってから再試行してください。");
                        break;
                    default:
                        console.error("[FirebaseError]", error);
                        setError("電話番号の更新に失敗しました。");
                }
            } else {
                console.error("[Unknown error]", error);
                setError("予期しないエラーが発生しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            {!isReverification ? (
                <InputReverification label="電話番号" setIsReverification={setIsReverification} />
            ) : !isTwoFactor ? (
                <TwoFactorForm userInfo={userInfo} onSuccess={() => setIsTwoFactor(true)} />
            ) : (
                <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 py-8">
                    <h2 className="text-lg font-semibold mb-6">電話番号の変更</h2>
                    <div className="border rounded-md">
                        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">現在の電話番号</div>
                            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                                <p className="col-span-2 text-sm">{userInfo.phoneNumber}</p>
                            </div>
                        </div>
                        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">新しい電話番号</div>
                            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                                <InputFieldLarge type="string" name="phoneNumber" value={newPhoneNumber} onChange={(e) => setNewPhoneNumber(e.target.value)} placeholder="新しい電話番号" />
                            </div>
                        </div>
                    </div>
                    {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
                    <div className="mt-6 flex justify-center gap-4">
                        <Button intent="cancel" isDisabled={isLoading} onClick={handleCancelButton}>
                            戻る
                        </Button>
                        <Button type="submit" isDisabled={isLoading || newPhoneNumber === ""}>
                            変更する
                        </Button>
                    </div>
                </form>
            )}
            <div id="recaptcha-container-change"></div>
        </div>
    );
};
