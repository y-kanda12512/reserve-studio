export const getPrefectures = async (qs?: string) => {
    const response = await fetch(`/api/prefectures${qs ? `?${qs}` : ""}`);

    if (!response.ok) {
        throw new Error(`Failed to get prefectures: ${response.status}`);
    }

    return response.json();
};
