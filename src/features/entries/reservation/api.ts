export const getReservations = async (roomId: string, qs: string) => {
    return await fetch(`/api/rooms/${roomId}/reservations${qs ? `?${qs}` : ""}`);
};
