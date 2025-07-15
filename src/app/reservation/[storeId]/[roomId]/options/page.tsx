import { getEquipments } from "@/features/entries/equipment/api";
import { StoreInstrument } from "@/features/entries/equipment/types";
import { OptionsComponent } from "@/features/reservation/common/options/components/OptionsComponent";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;

    return Meta({
        title: "オプション設定",
        description: "オプション設定 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/options`,
    });
};

export default async function ReservationOptionPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/payment`;
    const instrumentsQueryParams = {
        fields: ["id", "equipmentName", "categoryName", "rentalFee", "stockQuantity", "inUseCount"],
    };
    const qs = buildQueryString(instrumentsQueryParams);
    const instruments: StoreInstrument[] = await getEquipments(storeId, qs);

    return <OptionsComponent redirectPath={redirectPath} instruments={instruments} />;
}
