export const getStore = async (storeId: string, qs?: string) => {
    try {
        const res = await fetch(`/api/stores/${storeId}${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch store: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("店舗情報の取得に失敗しました:", error);
        throw error;
    }
};
