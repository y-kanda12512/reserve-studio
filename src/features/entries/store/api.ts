export const getStore = async (storeId: string, qs?: string) => {
    const response = await fetch(`${process.env.API_URL}/stores/${storeId}?${qs}`);

    if (!response.ok) {
        throw new Error(`Failed to get store: ${response.status}`);
    }

    return response.json();
};
