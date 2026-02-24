import { AvailabilityComponent } from "@/features/reservation/roomSelection/availability/components/AvailabilityComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string }> }): Promise<Metadata> => {
    const { storeId } = await params;

    return Meta({
        title: "スタジオ空き状況",
        description: "スタジオ空き状況 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/roomSelection/availability`,
    });
};

export default async function ReservationsAvailabilityPage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const redirectPath = `/reservation/${storeId}/roomSelection/options`;

    return <AvailabilityComponent redirectPath={redirectPath} />;
}
