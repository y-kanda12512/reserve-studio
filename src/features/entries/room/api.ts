export const getRoom = async (roomId: string, qs?: string) => {
    try {
        const res = await fetch(`/api/rooms/${roomId}${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch room: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("部屋情報の取得に失敗しました:", error);
        throw error;
    }
};

export const getRooms = async (storeId: string, qs?: string) => {
    try {
        const res = await fetch(`/api/stores/${storeId}/rooms${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch rooms: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("部屋情報の取得に失敗しました:", error);
        throw error;
    }
};
