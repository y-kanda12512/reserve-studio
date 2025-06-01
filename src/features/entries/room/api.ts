export const getRoom = async (roomId: string, qs?: string) => {
    return await fetch(`/api/rooms/${roomId}${qs ? `?${qs}` : ""}`);
};

export const getRooms = async (storeId: string, qs?: string) => {
    return await fetch(`/api/stores/${storeId}/rooms${qs ? `?${qs}` : ""}`);
};
