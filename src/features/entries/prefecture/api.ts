export const getPrefectures = async (qs?: string) => {
    try {
        const res = await fetch(`/api/prefectures${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch prefectures: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("都道府県データの取得に失敗しました:", error);
        throw error;
    }
};
