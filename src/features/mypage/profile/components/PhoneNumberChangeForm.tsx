"use client";

import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAuth, PhoneAuthProvider, updatePhoneNumber } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import { InputReverification } from "./InputReverificationForm";
import { InputFieldLarge } from "@/components/elements/form";
import { z } from "zod";
import { UserBasicInfo } from "@/features/entries/user/types";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { patchUser } from "@/features/entries/user/api";
import { TwoFactorForm } from "./TwoFactorForm";
import { toE164Japan } from "@/utils/toE164";
import { buildRecaptcha } from "@/utils/buildRecaptcha";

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
        } else {
            setError("");
        }

        const idToken = await getIdTokenByClient();

        if (!idToken) return;

        try {
            setIsLoading(true);

            // 1. 新番号を E.164 に
            const phoneE164 = toE164Japan(parsedPhoneNumber.data!);
            console.log("phoneE164:", phoneE164);

            // 2. reCAPTCHA
            const verifier = await buildRecaptcha(auth, "recaptcha-container-change");

            // 3. 新番号へ SMS
            const vid = await new PhoneAuthProvider(auth).verifyPhoneNumber(phoneE164, verifier); // render 後なので安全

            // 4. 6 桁コード入力
            const code = prompt("SMS で届いた 6桁コードを入力してください");
            if (!code) throw new Error("cancelled");

            // 5. credential → updatePhoneNumber
            const cred = PhoneAuthProvider.credential(vid, code);
            await updatePhoneNumber(auth.currentUser!, cred);

            await patchUser(userInfo.id, { phoneNumber: newPhoneNumber }, idToken);
            router.push("/mypage/profile/phoneNumberChange/success");
        } catch (err: any) {
            if (err.code === "auth/credential-already-in-use") {
                setError("その電話番号は別のアカウントで使用されています。");
            } else if (err.code === "auth/invalid-verification-code") {
                setError("認証コードが正しくありません。");
            } else {
                console.error(err);
                setError("電話番号の更新に失敗しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        console.log("isReverification:", isReverification, "isTwoFactor:", isTwoFactor);
    }, []);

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
                                <p className="col-span-2 text-sm text-gray-900">{userInfo.phoneNumber}</p>
                            </div>
                        </div>
                        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">新しい電話番号</div>
                            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                                <InputFieldLarge type="string" name="phoneNumber" value={newPhoneNumber} onChange={(e) => setNewPhoneNumber(e.target.value)} placeholder="新しい電話番号" />
                            </div>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-4">新しい電話番号を入力後、認証を行います。</p>
                    {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
                    <div className="mt-6 flex justify-center gap-4">
                        <Button intent="cancel" isDisabled={isLoading} onClick={handleCancelButton}>
                            戻る
                        </Button>
                        <Button type="submit" isDisabled={isLoading}>
                            変更する
                        </Button>
                    </div>
                </form>
            )}
            <div id="recaptcha-container-change"></div>
        </div>
    );
};
