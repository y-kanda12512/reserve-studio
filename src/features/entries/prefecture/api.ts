export const getPrefectures = async (qs?: string) => {
    return await fetch(`/api/prefectures${qs ? `?${qs}` : ""}`);
};
