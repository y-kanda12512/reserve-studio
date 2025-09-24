"use client";

import { ProfileInfoRow } from "@/components/elements/table";
import { ProfileData } from "@/features/entries/user/types";
import { Button } from "@/components/elements/button";
import { useRouter } from "next/navigation";
import { getAuth } from "firebase/auth";

type Props = {
    profileData: ProfileData;
};

export const ProfileList = ({ profileData }: Props) => {
    const auth = getAuth();
    const user = auth.currentUser;
    const router = useRouter();

    return (
        <div className="flex flex-col gap-y-6 mt-6 lg:gap-y-8">
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">ログインとセキュリティ</h2>
                <div className="flex flex-col gap-y-6 lg:border lg:border-lightGray4 lg:gap-y-0">
                    <ProfileInfoRow label="メールアドレス">
                        <p className="text-sm">{user?.email}</p>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="パスワード">
                        <p className="text-sm">**********</p>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="電話番号">
                        <p className="text-sm">{profileData.phoneNumber}</p>
                    </ProfileInfoRow>
                    <ProfileInfoRow label="2段階認証">
                        <p className="text-sm">{profileData.isTwoFactorEnabled ? "認証済み" : "未認証"}</p>
                    </ProfileInfoRow>
                </div>
            </div>
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">プロフィール情報</h2>
                <div className="flex flex-col gap-y-6 lg:border lg:border-lightGray4 lg:gap-y-0">
                    <ProfileInfoRow label="お名前">
                        {profileData.lastName}
                        {profileData.firstName}
                    </ProfileInfoRow>
                    <ProfileInfoRow label="フリガナ">
                        {profileData.lastNameKana}
                        {profileData.firstNameKana}
                    </ProfileInfoRow>
                    <ProfileInfoRow label="生年月日">{profileData.dateOfBirth}</ProfileInfoRow>
                    <ProfileInfoRow label="性別">{profileData.gender === "1" ? "男性" : profileData.gender === "2" ? "女性" : "その他"}</ProfileInfoRow>
                    <ProfileInfoRow label="郵便番号">{profileData.postalCode}</ProfileInfoRow>
                    <ProfileInfoRow label="都道府県">
                        {profileData.prefectureName}
                        {profileData.city}
                        {profileData.streetAddress}
                        {profileData.building}
                    </ProfileInfoRow>
                    <ProfileInfoRow label="配信用メールアドレス">{profileData?.isNotificationEnabled ? "配信を希望する" : "配信を希望しない"}</ProfileInfoRow>
                </div>
            </div>
            <div>
                <h2 className="pb-[14px] text-[18px] font-semibold">メールマガジン</h2>
                <div className="border border-lightGray4 p-3">{profileData?.isNotificationEnabled ? "配信を希望する" : "配信を希望しない"}</div>
            </div>
            <div className="mx-auto mt-6 w-full lg:mt-[35px] lg:max-w-[300px]">
                <Button type="submit" onClick={() => router.push("/mypage/profile/edit")}>
                    編集する
                </Button>
            </div>
        </div>
    );
};
