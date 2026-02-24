import { ReservationThanksComponent } from "@/features/reservation/common/thanks/ReservationThanksComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const generateMetadata = async ({ params }: { params: Promise<{ roomId: string; storeId: string }> }): Promise<Metadata> => {
    const { roomId, storeId } = await params;

    return Meta({
        title: "予約完了",
        description: "予約完了 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/thanks`,
    });
};

export default async function ReservationThanksPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");

    return <ReservationThanksComponent />;
}
