"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import Link from "next/link";
import { browserLocalPersistence, getAuth, isSignInWithEmailLink, setPersistence, signInWithEmailLink, updatePassword } from "firebase/auth";
import { app } from "@/libs/firebase/firebaseConfig";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import { Prefecture } from "@/features/entries/prefecture/types";
import { SignupUserFormData } from "../types/signupUserFormData";
import { Address } from "@/types";
import { DuplicateUserError } from "@/errors";
import { getUserExists, postUser } from "@/features/entries/user/api";
import { SignupProfileRecord } from "./SignupProfileRecord";
import { InputField, RadioField, SelectField } from "@/components/elements/form";
import { Button, PostalButton } from "@/components/elements/button";
import { fetchAddressByPostalcode } from "@/utils/addressByPostalcode";
import { sendVerificationEmail } from "../utils/firebaseSendSignupEmail";
import { useAuthContext } from "@/contexts/AuthProvider";
import { toast } from "react-toastify";
import { logoutUser } from "@/utils/logoutUser";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { FullscreenSpinner } from "@/components/elements/spinner";

type Props = {
    prefectures: Prefecture[];
};

export const UserInformationForm = ({ prefectures }: Props) => {
    const auth = getAuth(app);
    const { user } = useAuthContext();
    const router = useRouter();
    const [isAuthLoading, setIsAuthLoading] = useState(true);
    const [isPostUserLoading, setIsPostUserLoading] = useState(false);
    const [socialLoginFlag, setSocialLoginFlag] = useState<boolean>(false);
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [postalCodeError, setPostalCodeError] = useState<string>("");
    const [isInactive, setIsInactive] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [formData, setFormData] = useState<SignupUserFormData>({
        id: "",
        email: "",
        firstName: "",
        lastName: "",
        firstNameKana: "",
        lastNameKana: "",
        gender: "",
        dateOfBirth: "",
        phoneNumber: "",
        postalCode: "",
        prefectureCode: "",
        city: "",
        streetAddress: "",
        building: "",
        password: "",
    });

    const emailSchema = z.object({
        lastName: z
            .string()
            .regex(/^[a-zA-Zぁ-んァ-ヴ一-龥]*$/, "漢字、半角英字、ひらがな、全角カタカナで入力してください。")
            .min(1, "姓を入力してください。")
            .max(30, "姓は30字以内で入力してください。"),
        firstName: z
            .string()
            .regex(/^[a-zA-Zぁ-んァ-ヴ一-龥]*$/, "漢字、半角英字、ひらがな、全角カタカナで入力してください。")
            .min(1, "名を入力してください。")
            .max(30, "名は30字以内で入力してください。"),
        lastNameKana: z
            .string()
            .regex(/^[ァ-ヴー]*$/, "全角カタカナで入力してください。")
            .min(1, "姓(カナ)を入力してください。")
            .max(30, "姓(カナ)は30字以内で入力してください。"),
        firstNameKana: z
            .string()
            .regex(/^[ァ-ヴー]*$/, "全角カタカナで入力してください。")
            .min(1, "名(カナ)を入力してください。")
            .max(30, "名(カナ)は30字以内で入力してください。"),
        dateOfBirth: z
            .string()
            .refine((val) => /^\d{4}-\d{2}-\d{2}$/.test(val), {
                message: "年、月、日全て選択してください",
            })
            .refine(
                (val) => {
                    const [, month, day] = val.split("-");
                    return month !== "00" && day !== "00";
                },
                {
                    message: "年、月、日全て選択してください",
                }
            ),
        gender: z.enum(["1", "2", "3"], {
            errorMap: () => ({ message: "性別を選択してください" }),
        }),
        postalCode: z.string().regex(/^\d{7}$/, "郵便番号は半角7桁で入力してください"),
        prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "都道府県を選択してください"),
        city: z.string().min(1, "市区町村郡を入力してください。").max(20, "市区町村郡は20字以内で入力してください。"),
        streetAddress: z.string().min(1, "番地を入力してください。").max(20, "番地は20字以内で入力してください。"),
        building: z.string().max(40, "建物名は40字以内で入力してください。").nullable().or(z.undefined()),
        phoneNumber: z.string().regex(/^0\d{9,10}$/, "市外局番を含む10〜11桁の数字で入力してください"),
        password: z
            .string()
            .min(8, "パスワードは8文字以上で入力してください")
            .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, "英字と数字を含む必要があります"),
    });

    const socialSchema = z.object({
        lastName: z
            .string()
            .regex(/^[a-zA-Zぁ-んァ-ヴ一-龥]*$/, "漢字、半角英字、ひらがな、全角カタカナで入力してください。")
            .min(1, "姓を入力してください。")
            .max(30, "姓は30字以内で入力してください。"),
        firstName: z
            .string()
            .regex(/^[a-zA-Zぁ-んァ-ヴ一-龥]*$/, "漢字、半角英字、ひらがな、全角カタカナで入力してください。")
            .min(1, "名を入力してください。")
            .max(30, "名は30字以内で入力してください。"),
        lastNameKana: z
            .string()
            .regex(/^[ァ-ヴー]*$/, "全角カタカナで入力してください。")
            .min(1, "姓(カナ)を入力してください。")
            .max(30, "姓(カナ)は30字以内で入力してください。"),
        firstNameKana: z
            .string()
            .regex(/^[ァ-ヴー]*$/, "全角カタカナで入力してください。")
            .min(1, "名(カナ)を入力してください。")
            .max(30, "名(カナ)は30字以内で入力してください。"),
        dateOfBirth: z
            .string()
            .refine((val) => /^\d{4}-\d{2}-\d{2}$/.test(val), {
                message: "年・月・日をすべて選択してください。",
            })
            .refine(
                (val) => {
                    const [, month, day] = val.split("-");
                    return month !== "00" && day !== "00";
                },
                {
                    message: "年、月、日全て選択してください",
                }
            ),
        gender: z.enum(["1", "2", "3"], {
            errorMap: () => ({ message: "性別を選択してください" }),
        }),
        postalCode: z.string().regex(/^\d{7}$/, "郵便番号は半角7桁で入力してください"),
        prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "都道府県を選択してください"),
        city: z.string().min(1, "市区町村郡を入力してください。").max(20, "市区町村郡は20字以内で入力してください。"),
        streetAddress: z.string().min(1, "番地を入力してください。").max(20, "番地は20字以内で入力してください。"),
        building: z.string().max(40, "建物名は40字以内で入力してください。").nullable().or(z.undefined()),
        phoneNumber: z.string().regex(/^0\d{9,10}$/, "市外局番を含む10〜11桁の数字で入力してください"),
    });

    const currentSchema = socialLoginFlag ? socialSchema : emailSchema;

    useEffect(() => {
        let hasEmpty = false;
        if (socialLoginFlag) {
            const { firstName, lastName, firstNameKana, lastNameKana, dateOfBirth, gender, postalCode, prefectureCode, city, streetAddress, phoneNumber } = formData;
            hasEmpty = [firstName, lastName, firstNameKana, lastNameKana, dateOfBirth, gender, postalCode, prefectureCode, city, streetAddress, phoneNumber].some((value) => !value);
        } else {
            const { firstName, lastName, firstNameKana, lastNameKana, dateOfBirth, gender, postalCode, prefectureCode, city, streetAddress, phoneNumber, password } = formData;
            hasEmpty = [firstName, lastName, firstNameKana, lastNameKana, dateOfBirth, gender, postalCode, prefectureCode, city, streetAddress, phoneNumber, password].some((value) => !value);
        }

        setIsInactive(hasEmpty);
    }, [formData, socialLoginFlag]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDobChange = (field: "year" | "month" | "day", value: string) => {
        const current = formData.dateOfBirth.split("-");
        const [curY = "", curM = "", curD = ""] = current;

        const year = field === "year" ? value : curY;
        const month = field === "month" ? value.padStart(2, "0") : curM;
        const day = field === "day" ? value.padStart(2, "0") : curD;

        const newDob = [year, month, day].every((v) => v === "") ? "" : `${year}-${month}-${day}`;

        setFormData({ ...formData, dateOfBirth: newDob });
    };

    const handlePostalInput: React.ChangeEventHandler<HTMLInputElement> = (e) => {
        setPostalCodeError("");

        const val = e.target.value
            .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
            .replace(/[^0-9]/g, "")
            .slice(0, 7);

        setFormData((prev) => ({ ...prev, postalCode: val }));
    };

    const clearZodPostalError = () =>
        setErrors((prev) => {
            const { postalCode: _postalCode, ...rest } = prev;
            return rest;
        });

    const handlePostalSearch = async () => {
        const zip = formData.postalCode;
        clearZodPostalError();

        if (zip.length !== 7) {
            setPostalCodeError("郵便番号は半角7桁で入力してください。");
            return;
        }

        try {
            setPostalCodeError("");
            const addr: Address | null = await fetchAddressByPostalcode(zip);
            if (addr) {
                setFormData((prev) => ({
                    ...prev,
                    prefectureCode: addr.prefcode,
                    city: addr.city,
                    streetAddress: addr.town,
                }));
            } else {
                setPostalCodeError("該当する住所が見つかりませんでした");
            }
        } catch (e) {
            const msg = e instanceof Error ? e.message : "住所が取得できませんでした";
            setPostalCodeError(msg);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);

        const idToken = await auth.currentUser?.getIdToken();
        if (!idToken) {
            return;
        }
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
        setIsPostUserLoading(true);

        try {
            await fetchAddressByPostalcode(formData.postalCode);
        } catch (e) {
            const msg = e instanceof Error ? e.message : "該当する住所が見つかりませんでした";
            setPostalCodeError(msg);
            setIsPostUserLoading(false);
            return;
        }

        try {
            if (!socialLoginFlag && auth.currentUser) {
                await updatePassword(auth.currentUser, formData.password);
            }
        } catch (e) {
            if (e instanceof FirebaseError) {
                if (e.code === "auth/requires-recent-login") {
                    toast.error("リンクの有効期限が切れています。もう一度メールを送信します。");
                    try {
                        await sendVerificationEmail(auth.currentUser!.email!, auth);
                    } finally {
                        await logoutUser(auth, router, "/signup/thanks");
                        setIsPostUserLoading(false);
                    }
                    return;
                }
            } else {
                setErrorMessage("予期せぬエラーが発生しました。");
            }
        }

        const { password: _password, ...signupUserData } = formData;

        if (!idToken) return;

        try {
            await postUser(signupUserData, idToken);
        } catch (e) {
            if (e instanceof DuplicateUserError) {
                setErrorMessage("このユーザーは既に登録されています。");
            } else if (e instanceof Error) {
                setErrorMessage(e.message);
            } else {
                setErrorMessage("予期せぬエラーが発生しました。時間をおいて再度お試しください。");
            }
            return;
        } finally {
            setIsPostUserLoading(false);
        }

        toast.success("ユーザーの登録が完了しました。");
        const currentReservationUrl = localStorage.getItem("currentReservationUrl");

        if (currentReservationUrl) {
            router.push(currentReservationUrl);
        } else {
            router.push("/mypage/profile");
        }
    };

    useEffect(() => {
        const userDataCheck = async () => {
            if (!auth.currentUser) return;
            const idToken = await getIdTokenByClient();
            if (!idToken) return;
            const userData = await getUserExists(auth.currentUser.uid, idToken);

            if (userData) {
                toast.info("このユーザーは登録済みです。");
                router.push("/mypage/profile");
            }
        };

        userDataCheck();
    }, [auth]);

    useEffect(() => {
        if (user) {
            setFormData((prev) => ({
                ...prev,
                id: user.uid,
                email: user.email ?? "",
            }));
        }
    }, [user]);

    useEffect(() => {
        const completeSignIn = async () => {
            try {
                await setPersistence(auth, browserLocalPersistence);
                const currentUrl = window.location.href;

                if (!isSignInWithEmailLink(auth, currentUrl)) {
                    const isSocial = auth.currentUser?.providerData.some((p) => p.providerId !== "password");
                    if (isSocial) {
                        toast.success("認証が完了しました。");
                        setSocialLoginFlag(isSocial);
                    }
                    return;
                }

                setSocialLoginFlag(false);

                let email = localStorage.getItem("emailForSignIn");

                if (!email) {
                    email = window.prompt("メールアドレスを入力してください");
                    if (!email) {
                        toast.error("値が不正です。初めからやり直してください。");
                        router.push("/signup");
                        return;
                    }
                }

                try {
                    await signInWithEmailLink(auth, email, currentUrl);
                    localStorage.removeItem("emailForSignIn");
                    window.history.replaceState(null, "", "/signup/information");
                    toast.success("認証が完了しました。");
                } catch (e) {
                    if (e instanceof FirebaseError) {
                        switch (e.code) {
                            case "auth/expired-action-code":
                            case "auth/invalid-action-code":
                                toast.error("リンクの有効期限が切れています。もう一度メールを送信します。");

                                try {
                                    await sendVerificationEmail(auth.currentUser!.email!, auth);
                                } finally {
                                    await logoutUser(auth, router, "/signup/thanks");
                                    setIsAuthLoading(false);
                                }
                            case "auth/invalid-email":
                                toast.error("メールアドレスが不正です。初めからやり直してください。");
                                router.replace("/signup");
                                return;
                            case "auth/user-disabled":
                                toast.error("このアカウントは無効化されています。サポートへご連絡ください。");
                                router.replace("/signup");
                                return;
                            case "auth/user-not-found":
                                toast.error("このメールのユーザーが見つかりません。新規登録が必要です。");
                                router.replace("/signup");
                                return;
                            default:
                                toast.error("サインインに失敗しました。時間をおいて再度お試しください。");
                                router.replace("/signup");
                        }
                    } else {
                        toast.error("予期せぬエラーが発生しました。\nしばらく経ってからお試しください。");
                        router.replace("/signup");
                    }
                }
            } catch {
                toast.error("予期せぬエラーが発生しました。しばらく経ってからお試しください。");
                router.replace("/signup");
            } finally {
                setIsAuthLoading(false);
            }
        };

        completeSignIn();
    }, [auth, router]);

    if (isAuthLoading)
        return (
            <>
                <FullscreenSpinner isLoading={isAuthLoading} />
                <p>認証中...</p>
            </>
        );

    return (
        <>
            <p className="mt-[24px] text-center text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">新規ユーザー登録</p>
            <p className="mt-[14px] text-center text-[14px] lg:mt-[8px]">必要事項を入力してください</p>
            {errorMessage && <p className="mt-[14px] text-center text-[14px] text-red-600 lg:mt-[8px]">{errorMessage}</p>}
            <form autoComplete="on" onSubmit={handleSubmit} className="mt-[38px]">
                <div className="flex flex-col gap-y-[14px] lg:gap-y-0 lg:border lg:border-lightGray4">
                    {/* お名前 */}
                    <SignupProfileRecord label="お名前">
                        <div className="flex justify-between gap-x-[calc((14/354)*100%)] lg:flex-row lg:gap-4 lg:justify-start">
                            <div className="w-full">
                                <div className="hidden lg:block w-[40px]">姓</div>
                                <InputField type="text" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} placeholder="田中" error={errors.lastName} />
                            </div>
                            <div className="w-full">
                                <div className="hidden lg:block w-[40px]">名</div>
                                <InputField type="text" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleChange} placeholder="太郎" error={errors.firstName} />
                            </div>
                        </div>
                    </SignupProfileRecord>

                    {/* フリガナ */}
                    <SignupProfileRecord label="フリガナ">
                        <div className="flex justify-between gap-x-[calc((14/354)*100%)] lg:flex-row lg:gap-4 lg:justify-start">
                            <div className="w-full">
                                <div className="hidden lg:block w-[40px]">セイ</div>
                                <InputField type="text" name="lastNameKana" autoComplete="off" value={formData.lastNameKana} onChange={handleChange} placeholder="タナカ" error={errors.lastNameKana} />
                            </div>
                            <div className="w-full">
                                <div className="hidden lg:block w-[40px]">メイ</div>
                                <InputField type="text" name="firstNameKana" autoComplete="off" value={formData.firstNameKana} onChange={handleChange} placeholder="タロウ" error={errors.firstNameKana} />
                            </div>
                        </div>
                    </SignupProfileRecord>

                    {/* 生年月日 */}
                    <SignupProfileRecord label="生年月日">
                        <div className="flex gap-x-2 lg:gap-x-4">
                            <div className="flex items-center gap-x-2">
                                <SelectField name="birth-year" autoComplete="bday-year" value={formData.dateOfBirth.split("-")[0]} onChange={(e) => handleDobChange("year", e.target.value)}>
                                    <option value="">--</option>
                                    {Array.from({ length: 100 }, (_, i) => 2025 - i).map((year) => (
                                        <option key={year} value={String(year)}>
                                            {year}
                                        </option>
                                    ))}
                                </SelectField>
                                年
                            </div>
                            <div className="flex items-center gap-x-2">
                                <SelectField name="birth-month" autoComplete="bday-month" value={formData.dateOfBirth.split("-")[1]} onChange={(e) => handleDobChange("month", e.target.value)}>
                                    <option value="">--</option>
                                    {[...Array(12)].map((_, i) => {
                                        const month = String(i + 1).padStart(2, "0");
                                        return (
                                            <option key={month} value={month}>
                                                {month}
                                            </option>
                                        );
                                    })}
                                </SelectField>
                                月
                            </div>
                            <div className="flex items-center gap-x-2">
                                <SelectField name="birth-day" autoComplete="bday-day" value={formData.dateOfBirth.split("-")[2]} onChange={(e) => handleDobChange("day", e.target.value)}>
                                    <option value="">--</option>
                                    {[...Array(31)].map((_, i) => {
                                        const day = String(i + 1).padStart(2, "0");
                                        return (
                                            <option key={day} value={day}>
                                                {day}
                                            </option>
                                        );
                                    })}
                                </SelectField>
                                日
                            </div>
                        </div>
                        {errors.dateOfBirth && <p className="text-textAttention text-xs mt-1">{errors.dateOfBirth}</p>}
                    </SignupProfileRecord>

                    {/* 性別 */}
                    <SignupProfileRecord label="性別">
                        <div className="flex items-center gap-x-4">
                            <RadioField label="男性" name="gender" autoComplete="sex" value="1" onChange={handleChange} />
                            <RadioField label="女性" name="gender" autoComplete="sex" value="2" onChange={handleChange} />
                            <RadioField label="選択なし" name="gender" autoComplete="sex" value="3" onChange={handleChange} />
                        </div>
                        {errors.gender && <p className="text-textAttention text-xs mt-1">{errors.gender}</p>}
                    </SignupProfileRecord>

                    {/* 郵便番号 */}
                    <SignupProfileRecord label="郵便番号">
                        <div className="flex items-start flex-col justify-between gap-y-2 lg:flex-row lg:justify-start lg:gap-x-6">
                            <div>
                                <InputField type="text" name="postalCode" autoComplete="postal-code" value={formData.postalCode} onChange={handlePostalInput} placeholder="1234567" className="max-w-[180px]" />
                                <p className="text-textAttention text-xs mt-1">{postalCodeError}</p>
                                <p className="text-textAttention text-xs mt-1">{errors.postalCode}</p>
                            </div>
                            <PostalButton onClick={handlePostalSearch} />
                        </div>
                    </SignupProfileRecord>

                    {/* 都道府県 */}
                    <SignupProfileRecord label="都道府県">
                        <SelectField name="prefectureCode" autoComplete="address-level1" value={formData.prefectureCode} onChange={(e) => setFormData((prev) => ({ ...prev, prefectureCode: e.target.value }))} error={errors.prefectureCode} className="max-w-[180px]">
                            <option value="">--</option>
                            {prefectures?.map((prefecture) => (
                                <option key={prefecture.code} value={String(prefecture.code)}>
                                    {prefecture.name}
                                </option>
                            ))}
                        </SelectField>
                    </SignupProfileRecord>

                    {/* 市区町村郡 */}
                    <SignupProfileRecord label="市区町村郡">
                        <InputField type="text" name="city" autoComplete="address-level2" value={formData.city} onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))} placeholder="新宿区" error={errors.city} />
                    </SignupProfileRecord>

                    {/* 町域・番地 */}
                    <SignupProfileRecord label="町域・番地">
                        <InputField type="text" name="streetAddress" autoComplete="address-line1" value={formData.streetAddress} onChange={(e) => setFormData((prev) => ({ ...prev, streetAddress: e.target.value }))} placeholder="西新宿3丁目7-30" error={errors.streetAddress} />
                    </SignupProfileRecord>

                    {/* 建物名 */}
                    <SignupProfileRecord label="建物名">
                        <InputField type="text" name="building" autoComplete="address-line2" value={formData.building} onChange={(e) => setFormData((prev) => ({ ...prev, building: e.target.value }))} placeholder="フロンティアグラン西新宿　７F" error={errors.building} />
                    </SignupProfileRecord>

                    {/* メールアドレス */}
                    <SignupProfileRecord label="メールアドレス">
                        <InputField type="email" name="email" autoComplete="email" value={auth.currentUser?.email ?? ""} onChange={() => {}} readOnly />
                    </SignupProfileRecord>

                    {/* パスワード */}
                    {!socialLoginFlag && (
                        <SignupProfileRecord label="パスワード">
                            <InputField type="password" name="password" autoComplete="new-password" value={formData.password} onChange={handleChange} placeholder="新しいパスワード" error={errors.password} />
                            <p className="mt-2 text-darkGray7 text-[11px] lg:text-[16px]">半角の英字と数字を含む8文字以上の文字列</p>
                        </SignupProfileRecord>
                    )}

                    {/* 電話番号 */}
                    <SignupProfileRecord label="電話番号">
                        <InputField type="text" name="phoneNumber" autoComplete="tel" value={formData.phoneNumber} onChange={handleChange} placeholder="例） 0123456789" error={errors.phoneNumber} />
                    </SignupProfileRecord>
                </div>
                <p className="mt-6 text-[14px] lg:text-[16px] lg:mt-10">
                    <Link href="/terms" target="_blank" className="text-accent transition-opacity duration-300 hover:opacity-70">
                        利用規約
                    </Link>
                    と
                    <Link href="/privacy" target="_blank" className="text-accent transition-opacity duration-300 hover:opacity-70">
                        プライバシーポリシー
                    </Link>
                    をご確認の上、登録手続きを進めてください。
                </p>
                <div className="mx-auto mt-6 w-full lg:mt-[35px] lg:max-w-[300px]">
                    <Button type="submit" isDisabled={isInactive || isPostUserLoading}>
                        登録する
                    </Button>
                </div>
            </form>
            <FullscreenSpinner isLoading={isPostUserLoading} />
        </>
    );
};
