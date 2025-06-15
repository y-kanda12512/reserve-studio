export const getEquipments = async (storeId: string, qs?: string) => {
    const response = await fetch(`${process.env.API_URL}/stores/${storeId}/equipments${qs ? `?${qs}` : ""}`);

    if (!response.ok) {
        throw new Error(`Failed to get equipments: ${response.status}`);
    }

    return response.json();
};
