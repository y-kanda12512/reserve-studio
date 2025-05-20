"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import Link from "next/link";
import { browserLocalPersistence, getAuth, isSignInWithEmailLink, setPersistence, signInWithEmailLink, updatePassword } from "firebase/auth";
import { app } from "@/libs/FirebaseConfig";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";

export const UserInformationForm = () => {
    const auth = getAuth(app);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [socialLoginFlag, setSocialLoginFlag] = useState<boolean>(false);

    const emailSchema = z.object({
        password: z
            .string()
            .min(8, "パスワードは8文字以上で入力してください")
            .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, "英字と数字を含む必要があります"),
        firstName: z.string().nonempty("名を入力してください"),
        lastName: z.string().nonempty("姓を入力してください"),
        furiganaFirst: z
            .string()
            .nonempty("メイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "メイは全角カタカナのみで入力してください"),
        furiganaLast: z
            .string()
            .nonempty("セイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "セイは全角カタカナのみで入力してください"),
        phoneNumber: z.string().regex(/^\d{10,11}$/, "有効な電話番号を入力してください"),
    });

    const socialSchema = z.object({
        password: z.string().optional(),
        firstName: z.string().nonempty("名を入力してください"),
        lastName: z.string().nonempty("姓を入力してください"),
        furiganaFirst: z
            .string()
            .nonempty("メイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "メイは全角カタカナのみで入力してください"),
        furiganaLast: z
            .string()
            .nonempty("セイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "セイは全角カタカナのみで入力してください"),
        phoneNumber: z.string().regex(/^\d{10,11}$/, "有効な電話番号を入力してください"),
    });

    const currentSchema = socialLoginFlag ? socialSchema : emailSchema;

    const [formData, setFormData] = useState({
        password: "",
        firstName: "",
        lastName: "",
        furiganaFirst: "",
        furiganaLast: "",
        phoneNumber: "",
    });

    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [isInactive, setIsInactive] = useState<boolean>(true);

    useEffect(() => {
        let hasEmpty = false;
        if (socialLoginFlag) {
            const { firstName, lastName, furiganaFirst, furiganaLast, phoneNumber } = formData;
            hasEmpty = [firstName, lastName, furiganaFirst, furiganaLast, phoneNumber].some((value) => !value);
        } else {
            hasEmpty = Object.values(formData).some((value) => !value);
        }
        setIsInactive(hasEmpty);
    }, [formData, socialLoginFlag]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = currentSchema.safeParse(formData);
        if (!result.success) {
            const fieldErrors: Partial<Record<keyof typeof formData, string>> = {};
            result.error.issues.forEach((issue) => {
                const key = issue.path[0] as keyof typeof formData;
                fieldErrors[key] = issue.message;
            });
            setErrors(fieldErrors);
            return;
        }
        setErrors({});

        if (!socialLoginFlag && auth.currentUser) {
            await updatePassword(auth.currentUser, formData.password);
        }

        alert("ユーザーの登録が完了しました。");
        router.push("/login");
    };

    useEffect(() => {
        const completeSignIn = async () => {
            await setPersistence(auth, browserLocalPersistence);
            const currentUrl = window.location.href;

            if (isSignInWithEmailLink(auth, currentUrl)) {
                setSocialLoginFlag(false);
                let email = window.localStorage.getItem("emailForSignIn");
                if (!email) {
                    email = window.prompt("登録に使用したemailアドレスを入力してください。") || "";
                    if (email.trim() === "") {
                        alert("メールアドレスが入力されていません。再度登録してください。");
                        router.push("/signup");
                        return;
                    }
                }
                try {
                    if (email) {
                        await signInWithEmailLink(auth, email, currentUrl);
                        window.localStorage.removeItem("emailForSignIn");
                        alert("認証が完了しました。");
                    }
                } catch (error: unknown) {
                    if (error instanceof FirebaseError) {
                        const firebaseErr = error as FirebaseError;

                        switch (firebaseErr.code) {
                            case "auth/invalid-action-code":
                                alert("認証リンクが無効です。再度メールをご確認ください。");
                                break;
                            default:
                                alert("認証に失敗しました。再度お試しください。");
                        }

                        router.push("/signup");
                        return;
                    } else if (error instanceof Error) {
                        console.error("Error:", error.message);
                        alert("エラーが発生しました: " + error.message);
                    } else {
                        console.error("予期せぬエラー:", error);
                        alert("予期せぬエラーが発生しました。");
                    }
                }
            } else {
                setSocialLoginFlag(true);

                if (!auth.currentUser) {
                    router.push("/signup");
                    return;
                }
            }
            setLoading(false);
        };

        completeSignIn();
    }, [auth, router]);

    if (loading) return <p>認証中…</p>;

    return (
        <>
            <p className="mt-[24px] text-center text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">新規ユーザー登録</p>
            <p className="mt-[14px] text-center text-[14px] lg:mt-[8px]">必要事項を入力してください</p>
            <form onSubmit={handleSubmit} className="mt-[38px]">
                <div className="flex flex-col gap-y-[14px] lg:gap-y-0">
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">お名前</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-t lg:border-t-lightGray4 lg:border-r lg:border-b lg:border-lightGray4">
                            <div className="flex justify-between gap-x-[calc((14/354)*100%)] lg:flex-row lg:gap-4 lg:justify-start">
                                <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                    <div className="hidden lg:block w-[40px]">姓</div>
                                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" placeholder="田中" />
                                    {errors.lastName && <p className="text-red-600 text-xs mt-1">{errors.lastName}</p>}
                                </div>
                                <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                    <div className="hidden lg:block w-[40px]">名</div>
                                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" placeholder="太郎" />
                                    {errors.firstName && <p className="text-red-600 text-xs mt-1">{errors.firstName}</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">フリガナ</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <div className="flex justify-between gap-4 lg:flex-row lg:gap-4 lg:justify-start">
                                <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                    <div className="hidden lg:block w-[40px]">セイ</div>
                                    <input type="text" name="furiganaLast" value={formData.furiganaLast} onChange={handleChange} className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" placeholder="タナカ" />
                                    {errors.furiganaLast && <p className="text-red-600 text-xs mt-1">{errors.furiganaLast}</p>}
                                </div>
                                <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                    <div className="hidden lg:block w-[40px]">メイ</div>
                                    <input type="text" name="furiganaFirst" value={formData.furiganaFirst} onChange={handleChange} className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" placeholder="タロウ" />
                                    {errors.furiganaFirst && <p className="text-red-600 text-xs mt-1">{errors.furiganaFirst}</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">電話番号</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded" placeholder="例） 0123456789" />
                            {errors.phoneNumber && <p className="text-red-600 text-xs mt-1">{errors.phoneNumber}</p>}
                        </div>
                    </div>
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">メールアドレス</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">{auth.currentUser?.email}</div>
                    </div>
                    {!socialLoginFlag && (
                        <div className="flex flex-col w-full lg:flex-row">
                            <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">パスワード</div>
                            <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                                <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded" placeholder="新しいパスワード" />
                                {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password}</p>}
                                <p className="mt-2 text-darkGray7 text-[11px] lg:text-[16px]">半角の英字と数字を含む8文字以上の文字列</p>
                            </div>
                        </div>
                    )}
                </div>
                <p className="mt-6 text-[14px] lg:text-[16px] lg:mt-10">
                    <Link href="" className="text-accent transition-opacity duration-300 hover:opacity-70">
                        利用規約
                    </Link>
                    と
                    <Link href="" className="text-accent transition-opacity duration-300 hover:opacity-70">
                        プライバシーポリシー
                    </Link>
                    をご確認の上、登録手続きを進めてください。
                </p>
                <div className="mx-auto mt-6 w-full lg:mt-[35px] lg:max-w-[300px]">
                    <input type="submit" disabled={isInactive} className={`submit-btn ${isInactive ? "inactive" : ""} pt-[18.5px] pr-[14px] pb-[18.5px] pl-[13px] bg-accent w-full h-full text-white text-[14px] font-semibold tracking-[1.2px] rounded-[6px] transition-all duration-300 ease border border-accent cursor-pointer ${isInactive ? "" : "hover:bg-white hover:text-accent"}`} />
                </div>
            </form>
        </>
    );
};
