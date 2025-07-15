import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { TwoFactorSettingVerifyForm } from "@/features/mypage/profile/components/TwoFactorSettingVerifyForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "2段階認証設定 認証コード入力",
        description: "2段階認証設定 認証コード入力 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/twoFactorSetting/verify",
    });

export default async function TwoFactorSettingVerifyPage({ searchParams }: { searchParams: Promise<{ verificationId: string; phoneNumber: string }> }) {
    const { verificationId, phoneNumber } = await searchParams;
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;
    const usersQueryParams = {
        fields: ["id"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    const userInfo: UserBasicInfo = await getUser(userId, usersQueryString);

    return (
        <div>
            <TwoFactorSettingVerifyForm userInfo={userInfo} verificationId={verificationId} phoneNumber={phoneNumber} />
        </div>
    );
}
