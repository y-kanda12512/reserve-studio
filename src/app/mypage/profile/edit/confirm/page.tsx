import { ProfileConfirmComponent } from "@/features/mypage/profile/components/ProfileConfirmComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "会員情報変更確認",
        description: "会員情報変更確認 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/edit/confirm",
    });

export default async function ProfileConfirmPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;

    return <ProfileConfirmComponent userId={userId!} />;
}
