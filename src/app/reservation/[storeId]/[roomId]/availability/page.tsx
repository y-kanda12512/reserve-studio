import { AvailabilityComponent } from "@/features/reservation/selectedRoom/availability/components/AvailabilityComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;

    return Meta({
        title: "スタジオ空き状況",
        description: "スタジオ空き状況 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/availability`,
    });
};

export default async function ReservationsAvailabilityPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/options`;

    return (
        <>
            <AvailabilityComponent redirectPath={redirectPath} />
        </>
    );
}
