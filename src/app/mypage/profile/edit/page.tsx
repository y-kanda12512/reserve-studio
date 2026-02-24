import { getPrefectures } from "@/features/entries/prefecture/api";
import { getUserBasicProfile } from "@/features/entries/user/api";
import { ProfileForm } from "@/features/mypage/profile/components/ProfileForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "会員情報編集",
        description: "会員情報編集 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/edit",
    });

export default async function MypageProfilePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;

    const profileData = await getUserBasicProfile(userId);
    const prefectures = await getPrefectures();

    return <ProfileForm profileData={profileData} prefectures={prefectures} />;
}
