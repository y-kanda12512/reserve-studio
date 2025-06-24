import { getStore } from "@/features/entries/store/api";
import { StoreForm } from "@/features/store/components/StoreForm";
import { buildQueryString } from "@/utils/buildQueryString";

const storeQueryString = buildQueryString(
    {
        fields:
            [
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
            ]
    }
);

export default async function StorePage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const currentStore = await getStore(storeId, storeQueryString);

    return (
        <div className="text-darkGray1 text-sm">
            <StoreForm currentStore={currentStore} />
        </div>
    );
};
