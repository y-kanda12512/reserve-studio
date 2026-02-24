import { getReservedUserInfo } from "@/features/entries/user/api";
import { ResultComponent } from "@/features/reservation/selectedRoom/result/components/ResultComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;

    return Meta({
        title: "お支払い",
        description: "お支払い | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/result`,
    });
};

export default async function ReservationResultPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");
    const { storeId, roomId } = await params;
    const user = await getReservedUserInfo(userId);
    const prevPath = `/reservation/${storeId}/${roomId}/payment`;

    return <ResultComponent currentUser={user} prevPath={prevPath} />;
}
