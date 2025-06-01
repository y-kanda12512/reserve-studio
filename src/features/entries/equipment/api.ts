export const getEquipments = async (storeId: string, qs: string) => {
    return await fetch(`/api/stores/${storeId}/equipments${qs ? `?${qs}` : ""}`);
};
