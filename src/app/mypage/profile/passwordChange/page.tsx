import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { PasswordChangeForm } from "@/features/mypage/profile/components/PasswordChangeForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "パスワード変更",
        description: "パスワード変更 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/profile/passwordChange",
    });

export default async function PasswordChangePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;
    const usersQueryParams = {
        fields: ["id", "phoneNumber"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    const userInfo: UserBasicInfo = await getUser(userId, usersQueryString);

    return (
        <div className="text-darkGray1 text-sm">
            <PasswordChangeForm userInfo={userInfo} />
        </div>
    );
}
