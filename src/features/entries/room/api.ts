export const getRoom = async (roomId: string, qs?: string) => {
    const response = await fetch(`${process.env.API_URL}/rooms/${roomId}${qs ? `?${qs}` : ""}`);

    if (!response.ok) {
        throw new Error(`Failed to get room: ${response.status}`);
    }

    return response.json();
};

export const getRooms = async (storeId: string, qs?: string) => {
    const response = await fetch(`${process.env.API_URL}/stores/${storeId}/rooms${qs ? `?${qs}` : ""}`);

    if (!response.ok) {
        throw new Error(`Failed to get rooms: ${response.status}`);
    }

    return response.json();
};
