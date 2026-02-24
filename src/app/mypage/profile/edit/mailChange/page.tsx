import { MailChangeForm } from "@/features/mypage/profile/components/MailChangeForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "メールアドレス変更",
        description: "メールアドレス変更 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/edit/mailChange",
    });

export default async function MailChangePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;

    return (
        <div className="text-darkGray1 text-sm">
            <MailChangeForm />
        </div>
    );
}
