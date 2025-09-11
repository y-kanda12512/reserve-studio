import { buildQueryString } from "@/utils/buildQueryString";
import { StoreDetail, StoreReservationInfo } from "./types";

export const getStoreReservationInfo = async (storeId: string): Promise<StoreReservationInfo> => {
    const queryString = buildQueryString({ fields: ["id", "name", "hasParking", "phoneNumber", "businessHours", "phoneIconVisible", "webReservationDeadlineMinutes"] });
    const response = await fetch(`${process.env.API_URL}/stores/${storeId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get store: ${response.status}`);
    }

    return response.json();
};

export const getStoreDetail = async (storeId: string): Promise<StoreDetail> => {
    const queryString = buildQueryString({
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
    const response = await fetch(`${process.env.API_URL}/stores/${storeId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get store: ${response.status}`);
    }

    return response.json();
};
