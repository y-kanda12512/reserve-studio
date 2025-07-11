"use client";

import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { UserBasicInfo } from "@/features/entries/user/types";
import { useState } from "react";
import { fetchSignInMethodsForEmail, getAuth, verifyBeforeUpdateEmail } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import { InputReverification } from "./InputReverificationForm";
import { InputFieldLarge } from "@/components/elements/form";
import { TwoFactorForm } from "./TwoFactorForm";
import { useAuthContext } from "@/contexts/AuthProvider";
import { useRequirePhoneFactor } from "../../hooks/useRequirePhoneFactor";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { patchUser } from "@/features/entries/user/api";
import { firebaseGetUserByEmail } from "@/libs/firebaseGetUserByEmail";

type Props = {
    userInfo: UserBasicInfo;
};

export const MailChangeForm = ({ userInfo }: Props) => {
    const auth = getAuth(app);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isReverification, setIsReverification] = useState(false);
    const [isTwoFactor, setIsTwoFactor] = useState(false);
    const [newEmail, setNewEmail] = useState("");
    const [error, setError] = useState("");
    const { user } = useAuthContext();
    useRequirePhoneFactor(user, auth);

    const handleCancelButton = () => {
        router.push("/mypage/profile");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!auth.currentUser) return;
        const actionCodeSettings = {
            url: `${process.env.NEXT_PUBLIC_BASE_URL}/login`,
            handleCodeInApp: true,
        };

        if (newEmail === userInfo.email) {
            setError("現在のメールアドレスと同じです。別のメールアドレスを入力してください。");
            return;
        };

        const exists = await firebaseGetUserByEmail(newEmail);
        if (exists) {
            setError("このメールアドレスは既に登録されています。");
            return;
        };

        const idToken = await getIdTokenByClient();
        if (!idToken) return;

        setIsLoading(true);
        try {
            await verifyBeforeUpdateEmail(auth.currentUser, newEmail, actionCodeSettings);
            await patchUser(userInfo.id, { email: newEmail }, idToken);
            router.push(`/mypage/thanks/${encodeURIComponent(newEmail)}`);
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error("メール変更エラー:", error);
                setError(error.message);
            } else {
                setError("メールの送信に失敗しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            {!isReverification ? (
                <InputReverification label="メールアドレス" setIsReverification={setIsReverification} />
            ) : !isTwoFactor ? (
                <TwoFactorForm userInfo={userInfo} onSuccess={() => setIsTwoFactor(true)} />
            ) : (
                <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 py-8">
                    <h2 className="text-lg font-semibold mb-6">メールアドレスの変更</h2>
                    <div className="border rounded-md">
                        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">現在のメールアドレス</div>
                            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                                <p className="col-span-2 text-sm text-gray-900">{userInfo.email}</p>
                            </div>
                        </div>
                        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">新しいメールアドレス</div>
                            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                                <InputFieldLarge type="email" name="newEmail" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="新しいメールアドレス" />
                            </div>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-4">
                        新しいメールアドレスを入力してください。
                        <br />
                        変更確認用のURLを送信します。
                    </p>
                    {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
                    <div className="mt-6 flex justify-center gap-4">
                        <Button intent="cancel" isDisabled={isLoading} onClick={handleCancelButton}>
                            戻る
                        </Button>
                        <Button type="submit" isDisabled={isLoading || newEmail === ""}>
                            メールを送信
                        </Button>
                    </div>
                </form>
            )}
        </div>
    );
};
