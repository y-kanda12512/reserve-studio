import { RoomProvider } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { buildQueryString } from "@/utils/buildQueryString";
import { getRoom } from "@/features/entries/room/api";
import { ReservationContentSelectedRoom } from "@/features/reservation/selectedRoom/components/ReservationContentSelectedRoom";

export default async function ReservationContentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;
    const roomQueryParams = {
        fields: ["id", "name", "imageUrl1", "operatingHourStart", "operatingHourEnd", "fllorArea", "availableStartMinute", "amount"],
    };
    const roomQueryString = buildQueryString(roomQueryParams);
    const currentRoom = await getRoom(roomId, roomQueryString);

    return (
        <RoomProvider currentRoom={currentRoom}>
            <ReservationContentSelectedRoom>{children}</ReservationContentSelectedRoom>
        </RoomProvider>
    );
}
