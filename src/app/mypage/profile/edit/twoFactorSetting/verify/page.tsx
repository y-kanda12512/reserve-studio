import { TwoFactorSettingVerifyForm } from "@/features/mypage/profile/components/TwoFactorSettingVerifyForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "2段階認証設定 認証コード入力",
        description: "2段階認証設定 認証コード入力 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/edit/twoFactorSetting/verify",
    });

export default async function TwoFactorSettingVerifyPage({ searchParams }: { searchParams: Promise<{ verificationId: string; phoneNumber: string }> }) {
    const { verificationId, phoneNumber } = await searchParams;
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;

    return (
        <div>
            <TwoFactorSettingVerifyForm verificationId={verificationId} phoneNumber={phoneNumber} />
        </div>
    );
}
