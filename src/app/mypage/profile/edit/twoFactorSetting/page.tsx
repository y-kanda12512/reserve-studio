import { TwoFactorSettingForm } from "@/features/mypage/profile/components/TwoFactorSettingForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "2段階認証設定",
        description: "2段階認証設定 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/edit/twoFactorSetting",
    });

export default async function TwoFactorSettingPage() {
    return (
        <div className="text-darkGray1 text-sm">
            <TwoFactorSettingForm />
        </div>
    );
}
