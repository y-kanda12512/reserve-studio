"use client";

import { z } from "zod";
import { ProfileInfoRow } from "@/components/elements/table";
import { ProfileChangeLinkButton } from "./ProfileChangeLinkButton";
import { InputField, RadioField, SelectField } from "@/components/elements/form";
import { PostalButton } from "./PostalButton";
import { Prefecture } from "@/features/entries/prefecture/types";
import { useEffect, useState } from "react";
import { UserBasicInfo } from "@/features/entries/user/types";
import { UserProfileData } from "../types/userProfileData";
import { fetchAddressByPostalcode } from "@/utils/addressByPostalcode";
import { Address } from "@/types";
import Link from "next/link";
import { Button } from "@/components/elements/button";
import { useMypageContext } from "../../contexts/MypageContext";
import { useRouter } from "next/navigation";
import { getAuth } from "firebase/auth";

type Props = {
    userInfo: UserBasicInfo;
    prefectures: Prefecture[];
};

export const ProfileForm = ({ userInfo, prefectures }: Props) => {
    const auth = getAuth();
    const user = auth.currentUser;
    const hasProvider = user?.providerData.some((provider) => provider.providerId !== "password" && provider.providerId !== "phone");
    const router = useRouter();
    const { setProfileData } = useMypageContext();
    const [isInactive, setIsInactive] = useState<boolean>(true);
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [formData, setFormData] = useState<UserProfileData>({
        id: userInfo.id,
        firstName: userInfo.firstName ?? "",
        lastName: userInfo.lastName ?? "",
        firstNameKana: userInfo.firstNameKana ?? "",
        lastNameKana: userInfo.lastNameKana ?? "",
        gender: userInfo.gender ?? "",
        dateOfBirth: userInfo.dateOfBirth ?? "",
        postalCode: userInfo.postalCode ?? "",
        prefectureCode: userInfo.prefectureCode ?? "",
        city: userInfo.city ?? "",
        streetAddress: userInfo.streetAddress ?? "",
        building: userInfo.building ?? "",
        isNotificationEnabled: userInfo.isNotificationEnabled ?? false,
        email: userInfo.email ?? "",
    });
    const [prefectureName, setPrefectureName] = useState<string>("");

    const schema = z.object({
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
        prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "都道府県を選択してください"),
        city: z.string().nonempty("市区町村を入力してください"),
        streetAddress: z.string().nonempty("番地を入力してください"),
        building: z.string().optional(),
        email: z.string().email("有効なメールアドレスを入力してください"),
    });

    useEffect(() => {
        setPrefectureName(prefectures[parseInt(userInfo.prefectureCode, 10) - 1].name);
    }, [prefectures, userInfo.prefectureCode]);

    useEffect(() => {
        const { firstName, lastName, firstNameKana, lastNameKana, gender, dateOfBirth, postalCode, prefectureCode, city, streetAddress, email } = formData;
        const hasEmpty = [firstName, lastName, firstNameKana, lastNameKana, gender, dateOfBirth, postalCode, prefectureCode, city, streetAddress, email].some((value) => !value);

        setIsInactive(hasEmpty);
    }, [formData]);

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

    const handlePostalSearch = async () => {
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

    const handleSubmitButtonClick = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = schema.safeParse(formData);
        console.log("parse結果確認", result);
        console.log("formDataの確認をする：", formData);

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
        setProfileData({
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

        router.push("/mypage/profile/confirm");
    };

    return (
        <div className="flex flex-col gap-y-6 mt-6 lg:gap-y-8">
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">予約詳細</h2>
                <div className="flex flex-col gap-y-6 lg:border lg:border-lightGray4 lg:gap-y-0">
                    <ProfileInfoRow label="メールアドレス">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">{userInfo.email}</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/mailChange")} disabled={hasProvider} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="パスワード">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">**********</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/passwordChange")} disabled={hasProvider} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="電話番号">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">{userInfo.phoneNumber}</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/phoneNumberChange")} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="2段階認証">
                        <div className="flex items-center justify-between gap-x-2">
                            <p className="text-sm">{userInfo.isTwoFactorEnabled ? "認証済み" : "未認証"}</p>
                            <ProfileChangeLinkButton onClick={() => router.push("/mypage/profile/twoFactorSetting")} disabled={userInfo.isTwoFactorEnabled} />
                        </div>
                    </ProfileInfoRow>
                </div>
            </div>
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">プロフィール情報</h2>
                <div className="flex flex-col gap-y-6 lg:border lg:border-lightGray4 lg:gap-y-0">
                    <ProfileInfoRow label="お名前">
                        <div className="flex flex-col justify-between gap-y-2 w-full lg:flex-row lg:gap-x-4 lg:justify-start lg:flex-row">
                            <div>
                                <div className="flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-4">
                                    <p className="w-[28px] shrink-0">姓</p>
                                    <InputField type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="田中" />
                                </div>
                                {errors.lastName && <p className="text-textAttention text-xs mt-1">{errors.lastName}</p>}
                            </div>
                            <div>
                                <div className="flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-4">
                                    <p className="w-[28px] shrink-0">名</p>
                                    <InputField type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="太郎" />
                                </div>
                                {errors.firstName && <p className="text-textAttention text-xs mt-1">{errors.firstName}</p>}
                            </div>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="フリガナ">
                        <div className="flex flex-col justify-between gap-y-2 w-full lg:flex-row lg:gap-x-4 lg:justify-start lg:flex-row">
                            <div>
                                <div className="flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-4">
                                    <p className="w-[28px] shrink-0">セイ</p>
                                    <InputField type="text" name="lastNameKana" value={formData.lastNameKana} onChange={handleChange} placeholder="タナカ" />
                                </div>
                                {errors.lastNameKana && <p className="text-textAttention text-xs mt-1">{errors.lastNameKana}</p>}
                            </div>
                            <div>
                                <div className="flex items-start flex-col gap-y-2 lg:items-center lg:flex-row lg:gap-x-4">
                                    <p className="w-[28px] shrink-0">メイ</p>
                                    <InputField type="text" name="firstNameKana" value={formData.firstNameKana} onChange={handleChange} placeholder="タロウ" />
                                </div>
                                {errors.firstNameKana && <p className="text-textAttention text-xs mt-1">{errors.firstNameKana}</p>}
                            </div>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="生年月日">
                        <div className="flex items-center gap-x-4">
                            <div className="flex gap-x-2 lg:gap-x-4">
                                <div className="flex items-center gap-x-2">
                                    <SelectField name="birth-year" value={formData.dateOfBirth.split("-")[0]} onChange={(e) => handleDobChange("year", e.target.value)}>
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
                                    <SelectField name="birth-month" value={formData.dateOfBirth.split("-")[1]} onChange={(e) => handleDobChange("month", e.target.value)}>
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
                                    <SelectField name="birth-day" value={formData.dateOfBirth.split("-")[2]} onChange={(e) => handleDobChange("day", e.target.value)}>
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
                            <RadioField label="男性" name="gender" value="1" onChange={handleChange} checked={formData.gender === "1"} />
                            <RadioField label="女性" name="gender" value="2" onChange={handleChange} checked={formData.gender === "2"} />
                            <RadioField label="選択なし" name="gender" value="3" onChange={handleChange} checked={formData.gender === "3"} />
                            {errors.gender && <p className="text-textAttention text-xs mt-1">{errors.gender}</p>}
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="郵便番号">
                        <div className="flex items-center gap-x-6">
                            <div>
                                <InputField type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="1234567" className="max-w-[180px]" error={errors.postalCode} />
                            </div>
                            <PostalButton onClick={handlePostalSearch} />
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="都道府県">
                        <div className="flex items-center justify-between gap-x-2">
                            <SelectField
                                name="prefectureCode"
                                value={formData.prefectureCode}
                                onChange={(e) => {
                                    setFormData((prev) => ({ ...prev, prefectureCode: e.target.value }));
                                    setPrefectureName(e.target.options[e.target.selectedIndex].text);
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
                        <InputField type="text" name="city" value={formData.city} onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))} placeholder="東京都" error={errors.city} />
                    </ProfileInfoRow>
                    <ProfileInfoRow label="町域・番地">
                        <InputField type="text" name="streetAddress" value={formData.streetAddress} onChange={(e) => setFormData((prev) => ({ ...prev, streetAddress: e.target.value }))} placeholder="新宿区西新宿3丁目7-30" error={errors.streetAddress} />
                    </ProfileInfoRow>
                    <ProfileInfoRow label="建物名">
                        <InputField type="text" name="building" value={formData.building} onChange={(e) => setFormData((prev) => ({ ...prev, building: e.target.value }))} placeholder="フロンティアグラン西新宿　７F" error={errors.building} />
                    </ProfileInfoRow>
                    <ProfileInfoRow label="配信用メールアドレス">
                        <InputField type="email" name="email" value={formData.email} onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))} placeholder="gio@blastout.com" error={errors.email} />
                    </ProfileInfoRow>
                </div>
            </div>
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">メールマガジン</h2>
                <div className="border border-lightGray4 p-3">
                    <div className="flex items-center justify-between gap-x-2">
                        <label htmlFor="notification" className="cursor-pointer">
                            <input type="checkbox" name="isNotificationEnabled" id="notification" className="peer sr-only" onChange={handleChange} checked={formData.isNotificationEnabled} />
                            <span className="relative pl-8 text-[14px] cursor-pointer before:content-[''] before:absolute before:w-6 before:h-6 before:top-1/2 before:left-0 before:-translate-y-1/2 before:bg-[url('/common/checkboxUnchecked.png')] before:bg-center before:bg-no-repeat before:bg-contain after:content-['']  after:absolute  after:w-6  after:h-6  after:top-1/2  after:left-0  after:-translate-y-1/2 after:bg-[url('/common/checkboxChecked.png')]  after:bg-center  after:bg-no-repeat  after:bg-contain after:opacity-0 peer-checked:after:opacity-100 peer-checked:before:opacity-0">
                                キャンペーンやお知らせなど、会員様限定のお知らせメールをお届けします。
                            </span>
                        </label>
                    </div>
                </div>
            </div>
            <p>下記に記載のプライバシーポリシー・規約に同意のうえ以下の「確認画面へ」を押してください。</p>
            <div className="flex justify-center gap-x-6">
                <Link href="/privacy" className="text-sm text-accent underline transition-all duration-300 ease hover:opacity-70 lg:text-base">
                    プライバシーポリシー
                </Link>
                <Link href="/terms" className="text-sm text-accent underline transition-all duration-300 ease hover:opacity-70 lg:text-base">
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
