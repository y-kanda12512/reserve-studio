import { PhoneNumberChangeForm } from "@/features/mypage/profile/components/PhoneNumberChangeForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "電話番号変更",
        description: "電話番号変更 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/edit/phoneNumberChange",
    });

export default async function PhoneNumberChangePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;

    return (
        <div className="text-darkGray1 text-sm">
            <PhoneNumberChangeForm />
        </div>
    );
}
