"use client";

import { z } from "zod";
import { ProfileInfoRow } from "@/components/elements/table";
import { ProfileChangeLinkButton } from "./ProfileChangeLinkButton";
import { InputField, RadioField, SelectField } from "@/components/elements/form";
import { PostalButton } from "../../../../components/elements/button/PostalButton";
import { Prefecture } from "@/features/entries/prefecture/types";
import { useEffect, useMemo, useState } from "react";
import { ProfileData } from "@/features/entries/user/types";
import { UserProfileData } from "../types/userProfileData";
import { fetchAddressByPostalcode } from "@/utils/addressByPostalcode";
import { Address } from "@/types";
import Link from "next/link";
import { Button } from "@/components/elements/button";
import { useMypageContext } from "../../contexts/MypageContext";
import { useRouter } from "next/navigation";
import { getAuth } from "firebase/auth";

type Props = {
    profileData: ProfileData;
    prefectures: Prefecture[];
};

export const ProfileForm = ({ profileData, prefectures }: Props) => {
    const auth = getAuth();
    const user = auth.currentUser;
    const hasProvider = user?.providerData.some((provider) => provider.providerId !== "password" && provider.providerId !== "phone");
    const router = useRouter();
    const hasPhone = !!user?.phoneNumber || user?.providerData.some((p) => p.providerId === "phone");
    const { setPatchProfileData } = useMypageContext();
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [postalCodeError, setPostalCodeError] = useState<string>("");
    const [formData, setFormData] = useState<UserProfileData>({
        id: profileData.id,
        firstName: profileData.firstName ?? "",
        lastName: profileData.lastName ?? "",
        firstNameKana: profileData.firstNameKana ?? "",
        lastNameKana: profileData.lastNameKana ?? "",
        gender: profileData.gender ?? "",
        dateOfBirth: profileData.dateOfBirth ?? "",
        postalCode: profileData.postalCode ?? "",
        prefectureCode: profileData.prefectureCode ?? "",
        city: profileData.city ?? "",
        streetAddress: profileData.streetAddress ?? "",
        building: profileData.building ?? "",
        isNotificationEnabled: profileData.isNotificationEnabled ?? false,
        email: profileData.email ?? "",
    });

    const schema = z.object({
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
        postalCode: z.string().regex(/^[0-9]{7}$/, "郵便番号はハイフンなしの7桁数字で入力してください"),
        prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "都道府県を選択してください"),
        city: z.string().min(1, "市区町村郡を入力してください。").max(20, "市区町村郡は20字以内で入力してください。"),
        streetAddress: z.string().min(1, "番地を入力してください。").max(20, "番地は20字以内で入力してください。"),
        building: z.string().max(40, "建物名は40字以内で入力してください。").nullable().or(z.undefined()),
        email: z.string().email("有効なメールアドレスを入力してください"),
    });

    const prefectureName = useMemo(() => {
        const code = parseInt(formData.prefectureCode || "", 10);
        const item = Number.isFinite(code) && code > 0 ? prefectures[code - 1] : undefined;
        return item?.name ?? "";
    }, [formData.prefectureCode, prefectures]);

    const isInactive = useMemo(() => {
        const { firstName, lastName, firstNameKana, lastNameKana, gender, dateOfBirth, postalCode, prefectureCode, city, streetAddress, email } = formData;
        return [firstName, lastName, firstNameKana, lastNameKana, gender, dateOfBirth, postalCode, prefectureCode, city, streetAddress, email].some((v) => !v);
    }, [formData]);

    useEffect(() => {
        setPatchProfileData({
            firstName: "",
            lastName: "",
            firstNameKana: "",
            lastNameKana: "",
            gender: "",
            dateOfBirth: "",
            postalCode: "",
            prefectureCode: "",
            prefectureName: "",
            city: "",
            streetAddress: "",
            building: "",
            isNotificationEnabled: false,
            email: "",
        });

        localStorage.removeItem("patchProfileData");
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, type, value, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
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

    const clearZodPostalError = () =>
        setErrors((prev) => {
            const { postalCode: _postalCode, ...rest } = prev;
            return rest;
        });

    const handlePostalInput: React.ChangeEventHandler<HTMLInputElement> = (e) => {
        setPostalCodeError("");
        clearZodPostalError();

        const val = e.target.value
            .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
            .replace(/[^0-9]/g, "")
            .slice(0, 7);

        setFormData((prev) => ({ ...prev, postalCode: val }));
    };

    const handlePostalSearch = async () => {
        const zip = formData.postalCode;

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

    const handleSubmitButtonClick = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = schema.safeParse(formData);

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

        try {
            await fetchAddressByPostalcode(formData.postalCode);
        } catch (e) {
            clearZodPostalError();
            const msg = e instanceof Error ? e.message : "該当する住所が見つかりませんでした";
            setPostalCodeError(msg);
            return;
        }

        setPatchProfileData({
            firstName: formData.firstName,
            lastName: formData.lastName,
            firstNameKana: formData.firstNameKana,
            lastNameKana: formData.lastNameKana,
            gender: formData.gender,
            dateOfBirth: formData.dateOfBirth,
            postalCode: formData.postalCode,
            prefectureCode: formData.prefectureCode,
            prefectureName: prefectureName,
            city: formData.city,
            streetAddress: formData.streetAddress,
            building: formData.building,
            isNotificationEnabled: formData.isNotificationEnabled,
            email: formData.email,
        });

        localStorage.setItem(
            "patchProfileData",
            JSON.stringify({
                firstName: formData.firstName,
                lastName: formData.lastName,
                firstNameKana: formData.firstNameKana,
                lastNameKana: formData.lastNameKana,
                gender: formData.gender,
                dateOfBirth: formData.dateOfBirth,
                postalCode: formData.postalCode,
                prefectureCode: formData.prefectureCode,
                prefectureName: prefectureName,
                city: formData.city,
                streetAddress: formData.streetAddress,
                building: formData.building,
                isNotificationEnabled: formData.isNotificationEnabled,
                email: formData.email,
            })
        );

        router.push("/mypage/profile/edit/confirm");
    };

    return (
        <div className="flex flex-col gap-y-6 mt-6 lg:gap-y-8">
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">ログインとセキュリティ</h2>
                <div className="flex flex-col gap-y-6 lg:border lg:border-lightGray4 lg:gap-y-0">
                    <ProfileInfoRow label="メールアドレス">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">{user?.email}</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/edit/mailChange")} disabled={hasProvider} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="パスワード">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">**********</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/edit/passwordChange")} disabled={hasProvider} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="電話番号">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">{profileData.phoneNumber}</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/edit/phoneNumberChange")} disabled={!hasPhone} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="2段階認証">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">{profileData.isTwoFactorEnabled ? "認証済み" : "未認証"}</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/edit/twoFactorSetting")} disabled={profileData.isTwoFactorEnabled} />
                        </div>
                    </ProfileInfoRow>
                </div>
            </div>
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">プロフィール情報</h2>
                <div className="flex flex-col gap-y-6 lg:border lg:border-lightGray4 lg:gap-y-0">
                    <ProfileInfoRow label="お名前">
                        <div className="flex flex-col justify-between gap-y-2 w-full lg:flex-row lg:gap-x-4 lg:justify-start lg:flex-row">
                            <div className="w-full">
                                <div className="w-full flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-2">
                                    <p className="w-[28px] shrink-0">姓</p>
                                    <InputField type="text" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} placeholder="田中" />
                                    {errors.lastName && <p className="text-textAttention text-xs mt-1">{errors.lastName}</p>}
                                </div>
                            </div>
                            <div className="w-full">
                                <div className="w-full flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-2">
                                    <p className="w-[28px] shrink-0">名</p>
                                    <InputField type="text" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleChange} placeholder="太郎" />
                                </div>
                                {errors.firstName && <p className="text-textAttention text-xs mt-1">{errors.firstName}</p>}
                            </div>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="フリガナ">
                        <div className="flex flex-col justify-between gap-y-2 w-full lg:flex-row lg:gap-x-4 lg:justify-start lg:flex-row">
                            <div className="w-full">
                                <div className="w-full flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-2">
                                    <p className="w-[28px] shrink-0">セイ</p>
                                    <InputField type="text" name="lastNameKana" autoComplete="off" value={formData.lastNameKana} onChange={handleChange} placeholder="タナカ" />
                                </div>
                                {errors.lastNameKana && <p className="text-textAttention text-xs mt-1">{errors.lastNameKana}</p>}
                            </div>
                            <div className="w-full">
                                <div className="w-full flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-2">
                                    <p className="w-[28px] shrink-0">メイ</p>
                                    <InputField type="text" name="firstNameKana" autoComplete="off" value={formData.firstNameKana} onChange={handleChange} placeholder="タロウ" />
                                </div>
                                {errors.firstNameKana && <p className="text-textAttention text-xs mt-1">{errors.firstNameKana}</p>}
                            </div>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="生年月日">
                        <div className="flex items-center gap-x-4">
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
                        </div>
                        {errors.dateOfBirth && <p className="text-textAttention text-xs mt-1">{errors.dateOfBirth}</p>}
                    </ProfileInfoRow>
                    <ProfileInfoRow label="性別">
                        <div className="flex items-center gap-x-4">
                            <RadioField label="男性" name="gender" autoComplete="sex" value="1" onChange={handleChange} checked={formData.gender === "1"} />
                            <RadioField label="女性" name="gender" autoComplete="sex" value="2" onChange={handleChange} checked={formData.gender === "2"} />
                            <RadioField label="選択なし" name="gender" autoComplete="sex" value="3" onChange={handleChange} checked={formData.gender === "3"} />
                            {errors.gender && <p className="text-textAttention text-xs mt-1">{errors.gender}</p>}
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="郵便番号">
                        <div className="flex items-start flex-col justify-between gap-y-2 lg:flex-row lg:justify-start lg:gap-x-6">
                            <div>
                                <InputField type="text" name="postalCode" autoComplete="postal-code" value={formData.postalCode} onChange={handlePostalInput} placeholder="1234567" className="max-w-[180px]" />
                                <p className="text-textAttention text-xs mt-1">{postalCodeError}</p>
                                <p className="text-textAttention text-xs mt-1">{errors.postalCode}</p>
                            </div>
                            <PostalButton onClick={handlePostalSearch} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="都道府県">
                        <div className="flex items-center justify-between gap-x-2">
                            <SelectField
                                name="prefectureCode"
                                autoComplete="address-level1"
                                value={formData.prefectureCode}
                                onChange={(e) => {
                                    setFormData((prev) => ({ ...prev, prefectureCode: e.target.value }));
                                }}
                                error={errors.prefectureCode}
                                className="max-w-[180px]"
                            >
                                <option value="">--</option>
                                {prefectures?.map((prefecture) => (
                                    <option key={prefecture.code} value={String(prefecture.code)}>
                                        {prefecture.name}
                                    </option>
                                ))}
                            </SelectField>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="市区町村郡">
                        <InputField type="text" name="city" autoComplete="address-level2" value={formData.city} onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))} placeholder="新宿区" error={errors.city} />
                    </ProfileInfoRow>
                    <ProfileInfoRow label="町域・番地">
                        <InputField type="text" name="streetAddress" autoComplete="address-line1" value={formData.streetAddress} onChange={(e) => setFormData((prev) => ({ ...prev, streetAddress: e.target.value }))} placeholder="西新宿3丁目7-30" error={errors.streetAddress} />
                    </ProfileInfoRow>
                    <ProfileInfoRow label="建物名">
                        <InputField type="text" name="building" autoComplete="address-line2" value={formData.building} onChange={(e) => setFormData((prev) => ({ ...prev, building: e.target.value }))} placeholder="フロンティアグラン西新宿　７F" error={errors.building} />
                    </ProfileInfoRow>
                    <ProfileInfoRow label="配信用メールアドレス">
                        <InputField type="email" name="email" autoComplete="email" value={formData.email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} placeholder="gio@blastout.com" error={errors.email} />
                    </ProfileInfoRow>
                </div>
            </div>
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">メールマガジン</h2>
                <div className="border border-lightGray4 p-3">
                    <label htmlFor="notification" className="flex items-center gap-2 cursor-pointer select-none">
                        <input id="notification" name="isNotificationEnabled" type="checkbox" className="peer sr-only" onChange={handleChange} checked={formData.isNotificationEnabled} />
                        <span aria-hidden className="h-6 w-6 shrink-0 bg-[url('/common/checkboxUnchecked.png')] bg-contain bg-center peer-checked:bg-[url('/common/checkboxChecked.png')]" />
                        <p className="text-[14px] leading-relaxed">キャンペーンやお知らせなど、会員様限定のお知らせメールをお届けします。</p>
                    </label>
                </div>
            </div>
            <p>下記に記載のプライバシーポリシー・規約に同意のうえ以下の「確認画面へ」を押してください。</p>
            <div className="flex justify-center gap-x-6">
                <Link href="/privacy" target="_blank" className="text-sm text-accent underline transition-all duration-300 ease hover:opacity-70 lg:text-base">
                    プライバシーポリシー
                </Link>
                <Link href="/terms" target="_blank" className="text-sm text-accent underline transition-all duration-300 ease hover:opacity-70 lg:text-base">
                    利用規約
                </Link>
            </div>
            <div className="mx-auto mt-6 w-full lg:mt-[35px] lg:max-w-[300px]">
                <Button type="submit" onClick={handleSubmitButtonClick} isDisabled={isInactive}>
                    確認画面へ
                </Button>
            </div>
        </div>
    );
};
