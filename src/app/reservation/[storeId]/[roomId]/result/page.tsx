import { getUser } from "@/features/entries/user/api";
import { ReservationUserInfo } from "@/features/entries/user/types";
import { ResultComponent } from "@/features/reservation/selectedRoom/result/components/ResultComponent";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";
import { cookies } from "next/headers";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;

    return Meta({
        title: "お支払い",
        description: "お支払い | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/result`,
    });
};

export default async function ReservationResultPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    const usersQueryParams = {
        fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "prefectureName", "city", "streetAddress", "building", "email", "phoneNumber"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    if (!userId) return;
    const user: ReservationUserInfo = await getUser(userId, usersQueryString);
    console.log("userの中身：", user);

    return (
        <>
            <AuthRedirectLogin />
            <ResultComponent currentUser={user} />
        </>
    );
}
