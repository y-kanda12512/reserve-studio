export const getStore = async (storeId: string, qs?: string) => {
    return await fetch(`/api/stores/${storeId}${qs ? `?${qs}` : ""}`);
};
