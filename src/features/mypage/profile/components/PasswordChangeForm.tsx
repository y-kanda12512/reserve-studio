"use client";

import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getAuth, signOut } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import { InputReverification } from "./InputReverificationForm";
import { InputFieldLarge } from "@/components/elements/form";
import { z } from "zod";
import { updatePassword } from "firebase/auth";
import { TwoFactorForm } from "./TwoFactorForm";
import { UserBasicInfo } from "@/features/entries/user/types";
import { destroyCookie } from "nookies";
import { useAuthContext } from "@/contexts/AuthProvider";
import { useRequirePhoneFactor } from "../../hooks/useRequirePhoneFactor";
import { toast } from "react-toastify";

type Props = {
    userInfo: UserBasicInfo;
};

export const PasswordChangeForm = ({ userInfo }: Props) => {
    const auth = getAuth(app);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isReverification, setIsReverification] = useState(false);
    const [isTwoFactor, setIsTwoFactor] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [newPasswordConfirm, setNewPasswordConfirm] = useState("");
    const [error, setError] = useState("");
    const { user } = useAuthContext();
    useRequirePhoneFactor(user, auth);

    const passwordSchema = z
        .string()
        .min(8, "パスワードは8文字以上で入力してください")
        .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, "英字と数字を含む必要があります");

    const handleCancelButton = () => {
        router.push("/mypage/profile");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!auth.currentUser) return;

        const parsedPassword = passwordSchema.safeParse(newPassword);
        if (!parsedPassword.success) {
            setError("パスワードが弱すぎます。8文字以上で英数字を含む必要があります。");
            return;
        } else {
            setError("");
        }

        if (newPassword !== newPasswordConfirm) {
            setError("パスワードが一致しません。");
            return;
        }

        setIsLoading(true);
        try {
            await updatePassword(auth.currentUser, newPassword);

            destroyCookie(null, "userId");
            destroyCookie(null, "idToken");
            destroyCookie(null, "tokenExpired");
            destroyCookie(null, "refreshToken");
            await signOut(auth);

            toast.success("パスワード更新が完了しました。\n再度ログインしてください。");
            router.replace("/login");
        } catch (error: unknown) {
            if (error instanceof Error) {
                console.error("パスワード更新エラー:", error);
                setError(error.message);
            } else {
                console.error("予期しないエラー:", error);
                setError("パスワードの更新に失敗しました。");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            {!isReverification ? (
                <InputReverification label="パスワード" setIsReverification={setIsReverification} />
            ) : !isTwoFactor ? (
                <TwoFactorForm userInfo={userInfo} onSuccess={() => setIsTwoFactor(true)} />
            ) : (
                <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 py-8">
                    <h2 className="text-lg font-semibold mb-6">パスワードの変更</h2>
                    <div className="border rounded-md">
                        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">新しいパスワード</div>
                            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                                <InputFieldLarge type="password" name="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="新しいパスワード" />
                            </div>
                        </div>
                        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">新しいパスワード（確認用）</div>
                            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                                <InputFieldLarge type="password" name="password" value={newPasswordConfirm} onChange={(e) => setNewPasswordConfirm(e.target.value)} placeholder="新しいパスワード" />
                            </div>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-4">新しいパスワードを入力してください。</p>
                    {error && <p className="text-red-500 text-sm my-2">{error}</p>}
                    <div className="mt-6 flex justify-center gap-4">
                        <Button intent="cancel" isDisabled={isLoading} onClick={handleCancelButton}>
                            戻る
                        </Button>
                        <Button type="submit" isDisabled={isLoading || newPassword === "" || newPasswordConfirm === ""}>
                            変更する
                        </Button>
                    </div>
                </form>
            )}
        </div>
    );
};
