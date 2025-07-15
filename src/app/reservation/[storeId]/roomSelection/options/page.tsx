import { getEquipments } from "@/features/entries/equipment/api";
import { StoreInstrument } from "@/features/entries/equipment/types";
import { OptionsComponent } from "@/features/reservation/common/options/components/OptionsComponent";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string }> }): Promise<Metadata> => {
    const { storeId } = await params;

    return Meta({
        title: "オプション設定",
        description: "オプション設定 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/roomSelection/options`,
    });
};

export default async function ReservationOptionPage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const redirectPath = `/reservation/${storeId}/roomSelection/payment`;

    const instrumentsQueryParams = {
        fields: ["id", "equipmentName", "categoryName", "rentalFee", "stockQuantity", "inUseCount"],
    };
    const qs = buildQueryString(instrumentsQueryParams);

    const instruments: StoreInstrument[] = await getEquipments(storeId, qs);
    console.log("instruments:", instruments);

    return (
        <>
            <AuthRedirectLogin />
            <OptionsComponent redirectPath={redirectPath} instruments={instruments} />
        </>
    );
}
