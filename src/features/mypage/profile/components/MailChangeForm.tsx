"use client";

import { Button } from "@/components/elements/button/Button";
import { useRouter } from "next/navigation";
import { useSubmitAreaObserver } from "@/hooks/useSubmitAreaObserver";
import { UserBasicInfo } from "@/features/entries/user/types";
import { useState } from "react";
import { getAuth, verifyBeforeUpdateEmail } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import { InputReverification } from "./InputReverificationForm";

type Props = {
    userInfo: UserBasicInfo;
};

export const MailChangeForm = ({ userInfo }: Props) => {
    useSubmitAreaObserver();

    const auth = getAuth(app);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isReverification, setIsReverification] = useState(false);
    const [newEmail, setNewEmail] = useState("");
    const [error, setError] = useState("");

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
        verifyBeforeUpdateEmail(auth.currentUser, newEmail, actionCodeSettings).then(() => {
            router.push(`/mypage/thanks/${encodeURIComponent(newEmail)}`);
        }).catch(() => {
            setError('error');
        });
    };

    return (
        <div>
            {isReverification ?
                <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 py-8">
                    <h2 className="text-lg font-semibold mb-6">メールアドレスの変更</h2>
                    <div className="border rounded-md">
                        <div className="lg:grid lg:grid-cols-3 items-start lg:items-center border-b px-4 py-3 flex flex-col gap-1">
                            <label className="text-sm text-gray-700 font-bold">現在のメールアドレス</label>
                            <p className="col-span-2 text-sm text-gray-900">{userInfo.email}</p>
                        </div>
                        <div className="lg:grid lg:grid-cols-3 items-start lg:items-center px-4 py-3 flex flex-col gap-1">
                            <label htmlFor="newEmail" className="text-sm text-gray-700 font-bold">
                                新しいメールアドレス
                            </label>
                            <input
                                type="email"
                                id="newEmail"
                                value={newEmail}
                                onChange={(e) => setNewEmail(e.target.value)}
                                className="col-span-2 w-full rounded border border-gray-300 px-3 py-2 text-sm"
                                placeholder="新しいメールアドレス"
                                required
                            />
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-4">
                        新しいメールアドレスを入力してください。
                        <br />
                        変更確認用のURLを送信します。
                    </p>
                    {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
                    <div className="mt-6 flex justify-center gap-4">
                        <Button
                            isDisabled={isLoading}
                            onClick={handleCancelButton}
                            className="w-full flex-1 px-6 py-2 rounded-md border border-blue-500 text-blue-500 text-sm hover:bg-blue-50"
                        >
                            戻る
                        </Button>
                        <Button
                            type="submit"
                            isDisabled={isLoading}
                            className="w-full flex-1 px-6 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
                        >
                            メールを送信
                        </Button>
                    </div>
                </form>
                :
                <InputReverification label="メールアドレス" setIsReverification={setIsReverification} />
            }
        </div>
    );
};
