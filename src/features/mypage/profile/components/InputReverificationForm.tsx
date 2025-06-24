'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { app } from "@/libs/firebaseConfig";
import { getAuth, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { Button } from '@/components/elements/button';
import { InputField } from '@/components/elements/form';
import { z } from 'zod';
import { FirebaseError } from 'firebase/app';

type InputReverificationProps = {
    label: string;
    setIsReverification: (value: boolean) => void;
};

export const InputReverification = ({ label, setIsReverification }: InputReverificationProps) => {
    const auth = getAuth(app);
    const router = useRouter();
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessagePassword, setErrorMessagePassword] = useState<string>("");
    const passwordSchema = z
        .string()
        .min(8, "パスワードは8文字以上で入力してください")
        .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, "英字と数字を含む必要があります");
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const parsedPassword = passwordSchema.safeParse(password);
        if (!auth.currentUser?.email) {
            return;
        };
        if (!parsedPassword.success) {
            setErrorMessagePassword(parsedPassword.error.issues[0].message);
        } else {
            setErrorMessagePassword("");
        };
        try {
            setIsLoading(true);
            const credential = EmailAuthProvider.credential(auth.currentUser.email, password);
            await reauthenticateWithCredential(auth.currentUser, credential);
            setIsReverification(true);
        } catch (error: any) {
            if (error.code === "auth/invalid-credential") {
                setErrorMessagePassword("メールアドレス、またはパスワードが間違ってます。");
            } else if (error.code === "auth/user-not-found") {
                setErrorMessagePassword("ユーザーが見つかりません。");
            } else if (error.code === "auth/wrong-password") {
                setErrorMessagePassword("パスワードが正しくありません。");
            } else {
                setErrorMessagePassword("ログイン中にエラーが発生しました。\nしばらく経ってからお試しください。");
            };
        } finally {
            setIsLoading(false);
        };
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">{label}の変更</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                    {label}を変更するには再認証が必要です。
                    <br />
                    現在のメールアドレスとパスワードを入力してください。
                </p>
            </div>
            {label === "メールアドレス" && (
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">現在のメールアドレス</label>
                    <p className="text-sm text-gray-900 border border-gray-200 rounded px-3 py-2 bg-gray-50">
                        {auth.currentUser?.email || "取得中..."}
                    </p>
                </div>
            )}
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">パスワード</label>
                <InputField
                    type="password"
                    name="password"
                    onChange={handleChange}
                    value={password}
                    placeholder="パスワードを入力してください"
                    error={errorMessagePassword}
                />
            </div>
            <Button
                type="submit"
                className="w-full flex-1 px-6 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700"
                isLoading={isLoading}
            >
                再認証
            </Button>
        </form>
    );
};
