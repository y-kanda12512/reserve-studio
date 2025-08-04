import { getStoreDetail } from "@/features/entries/store/api";
import { StoreForm } from "@/features/store/components/StoreForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string }> }): Promise<Metadata> => {
    const { storeId } = await params;
    const currentStore = await getStoreDetail(storeId);

    return Meta({
        title: `店舗詳細 ${currentStore.name}`,
        description: `店舗詳細 ${currentStore.name} | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。`,
        url: `/stores/${storeId}`,
    });
};

export default async function StorePage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const currentStore = await getStoreDetail(storeId);

    return (
        <div className="text-darkGray1 text-sm">
            <StoreForm currentStore={currentStore} />
        </div>
    );
}
