"use client";

import { ProfileInfoRow } from "@/components/elements/table";
import { useMypageContext } from "../../contexts/MypageContext";
import { Button } from "@/components/elements/button";
import { patchUser } from "@/features/entries/user/api";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useState } from "react";
import { FullscreenSpinner } from "@/components/elements/spinner";

type Props = {
    userId: string;
};

export const ProfileConfirmComponent = ({ userId }: Props) => {
    const router = useRouter();
    const { patchProfileData } = useMypageContext();
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!patchProfileData) return;
        const { prefectureName: _, ...updates } = patchProfileData;

        setIsLoading(true);
        try {
            const idToken = await getIdTokenByClient();
            if (!idToken) return;
            await patchUser(userId, updates, idToken);
        } catch {
            toast.error("会員情報の更新に失敗しました。");
            return;
        } finally {
            setIsLoading(false);
        }

        localStorage.removeItem("patchProfileData");
        router.push("/mypage/profile");
        toast.success("会員情報の更新が完了しました。");
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <p className="mb-4 text-center lg:mb-6">下記の内容で会員情報を更新します。</p>
                <div className="flex flex-col gap-y-6 lg:border lg:border-lightGray4 lg:gap-y-0">
                    <ProfileInfoRow label="お名前">
                        <div className="flex gap-x-2 w-full lg:flex-row lg:justify-start">
                            <div>
                                <div className="flex items-start flex-col lg:items-center lg:flex-row">
                                    <p>{patchProfileData?.lastName}</p>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-start flex-col lg:items-center lg:flex-row">
                                    <p>{patchProfileData?.firstName}</p>
                                </div>
                            </div>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="フリガナ">
                        <div className="flex gap-x-2 w-full lg:flex-row lg:justify-start">
                            <div>
                                <div className="flex items-start flex-col lg:items-center lg:flex-row">
                                    <p>{patchProfileData?.lastNameKana}</p>
                                </div>
                            </div>
                            <div>
                                <div className="flex items-start flex-col lg:items-center lg:flex-row">
                                    <p>{patchProfileData?.firstNameKana}</p>
                                </div>
                            </div>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="生年月日">
                        <div className="flex items-center gap-x-4">
                            <div className="flex lg:gap-x-4">
                                <div className="flex items-center">
                                    <p>{patchProfileData?.dateOfBirth}</p>
                                </div>
                            </div>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="性別">
                        <div className="flex items-center gap-x-4">
                            <p>{patchProfileData?.gender === "1" ? "男性" : patchProfileData?.gender === "2" ? "女性" : "その他"}</p>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="郵便番号">
                        <div className="flex items-center gap-x-6">
                            <p>{patchProfileData?.postalCode}</p>
                        </div>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="都道府県">
                        <p>{patchProfileData?.prefectureName}</p>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="市区町村郡">
                        <p>{patchProfileData?.city}</p>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="町域・番地">
                        <p>{patchProfileData?.streetAddress}</p>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="建物名">
                        <p>{patchProfileData?.building}</p>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="メールマガジン">
                        <p>{patchProfileData?.isNotificationEnabled ? "配信を希望する" : "配信を希望しない"}</p>
                    </ProfileInfoRow>
                </div>

                <div className="flex flex-col justify-center mt-4 gap-y-4 lg:flex-row lg:gap-x-4 lg:mt-8">
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="cancel" onClick={() => router.push("/mypage/profile/edit")} isDisabled={isLoading}>
                            戻る
                        </Button>
                    </div>
                    <div className="w-full lg:max-w-[300px]">
                        <Button type="submit" isDisabled={isLoading}>
                            更新する
                        </Button>
                    </div>
                </div>
            </form>
            <FullscreenSpinner isLoading={isLoading} />
        </>
    );
};
