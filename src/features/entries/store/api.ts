import { buildQueryString } from "@/utils/buildQueryString";
import { StoreDetail, StoreReservationInfo } from "./types";

export const getStoreReservationInfo = async (storeId: string): Promise<StoreReservationInfo> => {
    const queryString = buildQueryString({ storesIsPublished: true, fields: ["id", "name", "hasParking", "phone", "businessHours", "phoneIconVisible", "webReservationDeadlineMinutes"] });
    const res = await fetch(`${process.env.API_URL}/stores/${storeId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get store: ${res.status}`);
    }

    return res.json();
};

export const getStoreDetail = async (storeId: string): Promise<StoreDetail> => {
    const queryString = buildQueryString({
        storesIsPublished: true,
        roomsIsPublished: true,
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
            "createdAt",
            "updatedAt",
            "rooms",
            "businessHours",
            "groupedBusinessHours",
            "closedDays",
        ],
    });

    const res = await fetch(`${process.env.API_URL}/stores/${storeId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get store: ${res.status}`);
    }

    return res.json();
};
