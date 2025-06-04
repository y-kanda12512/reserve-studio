export const getEquipments = async (storeId: string, qs?: string) => {
    try {
        const res = await fetch(`/api/stores/${storeId}/equipments${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch user: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("機材データの取得に失敗しました:", error);
        throw error;
    }
};
