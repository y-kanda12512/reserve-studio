import { getReservedUserInfo } from "@/features/entries/user/api";
import { ResultComponent } from "@/features/reservation/selectedRoom/result/components/ResultComponent";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { Meta } from "@/utils/meta";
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

export default async function ReservationResultPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;

    const user = await getReservedUserInfo(userId);
    const prevPath = `/reservation/${storeId}/${roomId}/payment`;

    return (
        <>
            <AuthRedirectLogin />
            <ResultComponent currentUser={user} prevPath={prevPath} />
        </>
    );
}
