import { getStore } from "@/features/entries/store/api";
import { StoreForm } from "@/features/store/components/StoreForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";

const storeQueryString = buildQueryString({
    fields: [
        "id",
        "companyId",
        "name",
        "catchText",
        "description",
        "notes",
        "postalCode",
        "prefectureCode",
        "prefectureName",
        "city",
        "addressLine1",
        "addressLine2",
        "phone",
        "slug",
        "themeColorCode",
        "headerImageUrl",
        "thumbnailImageUrl",
        "accessCar",
        "accessTrain",
        "accessBus",
        "accessOther",
        "snsUrlX",
        "snsUrlInstagram",
        "snsUrlTiktok",
        "hasParking",
        "isPublished",
        "createdAt",
        "updatedAt",
        "rooms",
        "businessHours",
        "groupedBusinessHours",
        "closedDays",
    ],
});

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string }> }): Promise<Metadata> => {
    const { storeId } = await params;
    const currentStore = await getStore(storeId, storeQueryString);

    return Meta({
        title: `店舗詳細 ${currentStore.name}`,
        description: `店舗詳細 ${currentStore.name} | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。`,
        url: `/stores/${storeId}`,
    });
};

export default async function StorePage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const currentStore = await getStore(storeId, storeQueryString);

    return (
        <div className="text-darkGray1 text-sm">
            <StoreForm currentStore={currentStore} />
        </div>
    );
}
