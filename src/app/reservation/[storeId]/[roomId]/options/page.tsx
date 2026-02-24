import { getEquipments } from "@/features/entries/equipment/api";
import { OptionsComponent } from "@/features/reservation/common/options/components/OptionsComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;

    return Meta({
        title: "オプション設定",
        description: "オプション設定 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/options`,
    });
};

export default async function ReservationOptionPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/payment`;
    const equipments = await getEquipments(storeId);
    const prevPath = `/reservation/${storeId}/${roomId}/availability`;

    return <OptionsComponent equipments={equipments} redirectPath={redirectPath} prevPath={prevPath} />;
}
