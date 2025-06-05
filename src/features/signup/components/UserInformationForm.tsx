"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import Link from "next/link";
import { browserLocalPersistence, getAuth, isSignInWithEmailLink, setPersistence, signInWithEmailLink, updatePassword } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import { useRouter } from "next/navigation";
import { FirebaseError } from "firebase/app";
import { Prefecture } from "@/features/entries/prefecture/types";
import { buildQueryString } from "@/utils/buildQueryString";
import { fetchAddressByPostalcode } from "../utils/addressByPostalcode";
import { SignupUserFormData } from "../types/signupUserFormData";
import { getIdToken } from "@/utils/getIdToken";
import Cookies from "js-cookie";
import { cookieOptions } from "@/utils/cookieOptions";
import { Address } from "../types/address";
import { DuplicateUserError } from "@/errors";
import { postUser } from "@/features/entries/user/api";
import { getPrefectures } from "@/features/entries/prefecture/api";

export const UserInformationForm = () => {
    const auth = getAuth(app);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [socialLoginFlag, setSocialLoginFlag] = useState<boolean>(false);
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [isInactive, setIsInactive] = useState<boolean>(true);
    const [prefectures, setPrefectures] = useState<Prefecture[] | undefined>(undefined);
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

    const initialQueryParams = {
        fields: ["code", "name"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        const fetchPrefectures = async () => {
            try {
                const data: Prefecture[] = await getPrefectures(qs);
                setPrefectures(data);
            } catch (error: unknown) {
                if (error instanceof Error) {
                    console.error("fetchPrefectures error:", error.message);
                    console.error(error.stack);
                } else {
                    console.error("fetchPrefectures unknown error:", error);
                }
            }
        };

        fetchPrefectures();
    }, [qs]);

    useEffect(() => {
        const loadAddress = async () => {
            const zip = formData.postalCode;
            if (!/^\d{7}$/.test(zip)) return;

            try {
                const addr: Address | null = await fetchAddressByPostalcode(zip);
                if (addr) {
                    setFormData((prev) => ({
                        ...prev,
                        prefectureCode: addr.prefcode,
                        city: addr.city,
                        streetAddress: addr.town,
                    }));
                }
            } catch (e) {
                console.error("郵便番号検索エラー:", e);
            }
        };

        loadAddress();
    }, [formData.postalCode]);

    const emailSchema = z.object({
        firstName: z.string().nonempty("名を入力してください"),
        lastName: z.string().nonempty("姓を入力してください"),
        firstNameKana: z
            .string()
            .nonempty("メイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "メイは全角カタカナのみで入力してください"),
        lastNameKana: z
            .string()
            .nonempty("セイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "セイは全角カタカナのみで入力してください"),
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
        postalCode: z.string().regex(/^[0-9]{7}$/, "郵便番号はハイフンなしの7桁数字で入力してください"),
        prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "有効な都道府県コードを入力してください"),
        city: z.string().nonempty("市区町村を入力してください"),
        streetAddress: z.string().nonempty("番地を入力してください"),
        building: z.string().optional(),
        phoneNumber: z.string().regex(/^\d{10,11}$/, "有効な電話番号を入力してください"),
        password: z
            .string()
            .min(8, "パスワードは8文字以上で入力してください")
            .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, "英字と数字を含む必要があります"),
    });

    const socialSchema = z.object({
        firstName: z.string().nonempty("名を入力してください"),
        lastName: z.string().nonempty("姓を入力してください"),
        firstNameKana: z
            .string()
            .nonempty("メイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "メイは全角カタカナのみで入力してください"),
        lastNameKana: z
            .string()
            .nonempty("セイを入力してください")
            .regex(/^[ァ-ヶー]+$/, "セイは全角カタカナのみで入力してください"),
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
        postalCode: z.string().regex(/^[0-9]{7}$/, "郵便番号はハイフンなしの7桁数字で入力してください"),
        prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "有効な都道府県コードを入力してください"),
        city: z.string().nonempty("市区町村を入力してください"),
        streetAddress: z.string().nonempty("番地を入力してください"),
        building: z.string().optional(),
        phoneNumber: z.string().regex(/^\d{10,11}$/, "有効な電話番号を入力してください"),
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);
        console.log("handleSubmit処理実行中");

        const idToken = await getIdToken();
        if (!idToken) {
            console.warn("ID トークンが取得できませんでした");
            return;
        }

        const result = currentSchema.safeParse(formData);

        console.log("parse結果確認", result);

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

        // formDataの中からパスワードを除外する
        const { password: _password, ...signupUserData } = formData;

        console.log("formDataの処理を確認", signupUserData);

        if (!idToken) {
            console.log("存在していない場合はhandleSubmit処理中断");
            return;
        }

        try {
            await postUser(signupUserData, idToken);
        } catch (err: unknown) {
            if (err instanceof DuplicateUserError) {
                setErrorMessage("このユーザーは既に登録されています。");
            } else if (err instanceof Error) {
                setErrorMessage(err.message);
            } else {
                setErrorMessage("予期せぬエラーが発生しました。時間をおいて再度お試しください。");
            }

            return;
        }

        alert("ユーザーの登録が完了しました。");
        const currentReservationUrl = localStorage.getItem("currentReservationUrl");

        if (currentReservationUrl) {
            router.push(currentReservationUrl);
        } else {
            router.push("/");
        }
    };

    useEffect(() => {
        if (isLoading) return;

        const user = auth.currentUser;

        if (!user) {
            router.push("/signup");
            return;
        }

        if (user) {
            setFormData((prev) => ({
                ...prev,
                id: user.uid,
                email: user.email ?? "",
            }));
        }
    }, [isLoading]);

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

                        const user = auth.currentUser!;
                        Cookies.set("refreshToken", user.refreshToken, cookieOptions);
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
            setIsLoading(false);
        };

        completeSignIn();
    }, [auth, router]);

    if (isLoading) return <p>認証中…</p>;

    return (
        <>
            <p className="mt-[24px] text-center text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">新規ユーザー登録</p>
            <p className="mt-[14px] text-center text-[14px] lg:mt-[8px]">必要事項を入力してください</p>
            <p className="mt-[14px] text-center text-[14px] text-red-600 lg:mt-[8px]">{errorMessage}</p>
            <form onSubmit={handleSubmit} className="mt-[38px]">
                <div className="flex flex-col gap-y-[14px] lg:gap-y-0">
                    {/* お名前 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">お名前</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-t lg:border-t-lightGray4 lg:border-r lg:border-b lg:border-lightGray4">
                            <div className="flex justify-between gap-x-[calc((14/354)*100%)] lg:flex-row lg:gap-4 lg:justify-start">
                                <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                    <div className="hidden lg:block w-[40px]">姓</div> <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" placeholder="田中" />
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
                    {/* フリガナ */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">フリガナ</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <div className="flex justify-between gap-4 lg:flex-row lg:gap-4 lg:justify-start">
                                <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                    <div className="hidden lg:block w-[40px]">セイ</div>
                                    <input type="text" name="lastNameKana" value={formData.lastNameKana} onChange={handleChange} className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" placeholder="タナカ" />
                                    {errors.lastNameKana && <p className="text-red-600 text-xs mt-1">{errors.lastNameKana}</p>}
                                </div>
                                <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                    <div className="hidden lg:block w-[40px]">メイ</div>
                                    <input type="text" name="firstNameKana" value={formData.firstNameKana} onChange={handleChange} className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" placeholder="タロウ" />
                                    {errors.firstNameKana && <p className="text-red-600 text-xs mt-1">{errors.firstNameKana}</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* 生年月日 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">生年月日</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <div className="flex gap-x-2 lg:gap-x-4">
                                <div className="flex items-center gap-x-2">
                                    <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                        <select name="birth-year" value={formData.dateOfBirth.split("-")[0]} onChange={(e) => handleDobChange("year", e.target.value)} className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[60px] mini:p-[8px] mini:text-[12px] lg:px-[12.5px] lg:w-[85px] lg:text-[16px]">
                                            <option value="">--</option>
                                            {Array.from({ length: 100 }, (_, i) => 2025 - i).map((year) => (
                                                <option key={year} value={String(year)}>
                                                    {year}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    年
                                </div>
                                <div className="flex items-center gap-x-2">
                                    <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                        <select name="birth-month" value={formData.dateOfBirth.split("-")[1]} onChange={(e) => handleDobChange("month", e.target.value)} className="w-[56px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[60px] mini:p-[8px] mini:text-[12px] lg:px-[12.5px] lg:w-[67px] lg:text-[16px]">
                                            <option value="">--</option>
                                            {[...Array(12)].map((_, i) => {
                                                const month = String(i + 1).padStart(2, "0");
                                                return (
                                                    <option key={month} value={month}>
                                                        {month}
                                                    </option>
                                                );
                                            })}
                                        </select>
                                    </div>
                                    月
                                </div>
                                <div className="flex items-center gap-x-2">
                                    <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                        <select name="birth-month" value={formData.dateOfBirth.split("-")[2]} onChange={(e) => handleDobChange("day", e.target.value)} className="w-[56px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[60px] mini:p-[8px] mini:text-[12px] lg:px-[12.5px] lg:w-[67px] lg:text-[16px]">
                                            <option value="">--</option>
                                            {[...Array(31)].map((_, i) => {
                                                const day = String(i + 1).padStart(2, "0");
                                                return (
                                                    <option key={day} value={day}>
                                                        {day}
                                                    </option>
                                                );
                                            })}
                                        </select>
                                    </div>
                                    日
                                </div>
                            </div>
                            {errors.dateOfBirth && <p className="text-red-600 text-xs mt-1">{errors.dateOfBirth}</p>}
                        </div>
                    </div>
                    {/* 性別 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">性別</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <div className="flex items-center gap-x-4">
                                <label className="flex items-center gap-x-3">
                                    <input className="w-[20px] h-[20px] m-0" type="radio" name="gender" value="1" onChange={handleChange} />
                                    <span>男性</span>
                                </label>
                                <label className="flex items-center gap-x-3">
                                    <input className="w-[20px] h-[20px] m-0" type="radio" name="gender" value="2" onChange={handleChange} />
                                    <span>女性</span>
                                </label>
                                <label className="flex items-center gap-x-3">
                                    <input className="w-[20px] h-[20px] m-0" type="radio" name="gender" value="3" onChange={handleChange} />
                                    <span>選択なし</span>
                                </label>
                            </div>
                            {errors.gender && <p className="text-red-600 text-xs mt-1">{errors.gender}</p>}
                        </div>
                    </div>
                    {/* 郵便番号 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">郵便番号</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <input type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded lg:max-w-[200px] " placeholder="1234567" />
                            {errors.postalCode && <p className="text-red-600 text-xs mt-1">{errors.postalCode}</p>}
                        </div>
                    </div>
                    {/* 都道府県 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">都道府県</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <div className="flex flex-col gap-y-2">
                                <div className="w-fit relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                    <select name="prefectureCode" value={formData.prefectureCode} onChange={(e) => setFormData((prev) => ({ ...prev, prefectureCode: e.target.value }))} className="w-[100px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:p-[8px] mini:text-[12px] lg:px-[12.5px] lg:w-[120px] lg:text-[16px]">
                                        <option value="">--</option>
                                        {prefectures?.map((prefecture) => (
                                            <option key={prefecture.code} value={String(prefecture.code)}>
                                                {prefecture.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* 市区町村郡 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">市区町村郡</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <input name="city" value={formData.city} onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))} className="w-full border border-gray-300 p-2 rounded" />
                        </div>
                    </div>
                    {/* 町域・番地 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">町域・番地</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <input name="streetAddress" value={formData.streetAddress} onChange={(e) => setFormData((prev) => ({ ...prev, streetAddress: e.target.value }))} className="w-full border border-gray-300 p-2 rounded" />
                        </div>
                    </div>
                    {/* 建物名 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">建物名</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <input name="building" value={formData.building} onChange={(e) => setFormData((prev) => ({ ...prev, building: e.target.value }))} className="w-full border border-gray-300 p-2 rounded" />
                        </div>
                    </div>
                    {/* 電話番号 */}
                    <div className="flex flex-col w-full lg:flex-row">
                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">電話番号</div>
                        <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full border border-gray-300 p-2 rounded" placeholder="例） 0123456789" />
                            {errors.phoneNumber && <p className="text-red-600 text-xs mt-1">{errors.phoneNumber}</p>}
                        </div>
                    </div>
                    {/* メールアドレス */}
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
