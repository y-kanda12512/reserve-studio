import { buildQueryString } from "@/utils/buildQueryString";
import { StoreEquipment } from "./types";

export const getEquipments = async (storeId: string): Promise<StoreEquipment[]> => {
    const queryString = buildQueryString({ fields: ["id", "equipmentName", "categoryName", "rentalFee", "stockQuantity", "inUseCount"] });
    const response = await fetch(`${process.env.API_URL}/stores/${storeId}/equipments?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get equipments: ${response.status}`);
    }

    return response.json();
};
