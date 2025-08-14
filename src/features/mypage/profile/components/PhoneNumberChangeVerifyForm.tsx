"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getAuth, PhoneAuthProvider, updatePhoneNumber } from "firebase/auth";
import { app } from "@/libs/firebase/firebaseConfig";
import { Button } from "@/components/elements/button/Button";
import { z } from "zod";
import { patchUser } from "@/features/entries/user/api";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { FirebaseError } from "firebase/app";
import { InputFieldLarge } from "@/components/elements/form";
import { toast } from "react-toastify";
import Link from "next/link";
import { Spinner } from "@/components/elements/spinner/Spinner";

type Props = {
    verificationId: string;
    phoneNumber: string;
};

export const PhoneNumberChangeVerifyForm = ({ verificationId, phoneNumber }: Props) => {
    const router = useRouter();
    const auth = getAuth(app);
    const [code, setCode] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const codeSchema = z.string().regex(/^\d{6}$/, "6桁の数字を入力してください。");

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        if (!verificationId) return;
        const parsed = codeSchema.safeParse(code);
        if (!parsed.success) {
            setError(parsed.error.issues[0].message);
            return;
        } else {
            setError("");
        }

        const idToken = await getIdTokenByClient();
        if (!idToken) return;

        try {
            if (!auth.currentUser) return;
            const cred = PhoneAuthProvider.credential(verificationId, code);
            await updatePhoneNumber(auth.currentUser, cred);
            await patchUser(auth.currentUser?.uid, { phoneNumber: phoneNumber }, idToken);

            toast.success("電話番号を変更しました。");
            router.replace("/mypage/profile");
        } catch (error: unknown) {
            if (error instanceof FirebaseError) {
                switch (error.code) {
                    case "auth/invalid-verification-code":
                        setError("認証コードが正しくありません。");
                        break;
                    case "auth/code-expired":
                        setError("認証コードの有効期限が切れています。再送信してください。");
                        break;
                    case "auth/credential-already-in-use":
                    case "auth/account-exists-with-different-credential":
                        setError("この電話番号は別のアカウントに既に登録されています。");
                        break;
                    case "auth/user-disabled":
                        setError("このユーザーは無効化されています。");
                        break;
                    case "auth/network-request-failed":
                        setError("ネットワークエラーが発生しました。通信環境を確認してください。");
                        break;
                    default:
                        setError("電話番号の更新に失敗しました。");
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
            <form onSubmit={handleVerify} className="mx-auto py-10">
                <h2 className="text-lg font-semibold mb-4">確認コード入力</h2>
                <div className="border rounded-md">
                    <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                        <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">電話番号（携帯）</div>
                        <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                            <p className="mb-2 text-sm">{phoneNumber?.slice(0, -4) + "****"}</p>
                        </div>
                    </div>
                    <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
                        <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">認証コード</div>
                        <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">
                            <InputFieldLarge name="phone" value={code} onChange={(e) => setCode(e.target.value)} placeholder="123456" />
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
                    <Button type="submit" isDisabled={isLoading}>
                        認証する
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
            <Spinner isLoading={isLoading} />
        </>
    );
};
