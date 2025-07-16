import { RoomProvider } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { buildQueryString } from "@/utils/buildQueryString";
import { getRoom } from "@/features/entries/room/api";
import { ReservationContentSelectedRoom } from "@/features/reservation/selectedRoom/components/ReservationContentSelectedRoom";
import { RoomReservationInfo } from "@/features/entries/room/types";

export default async function ReservationContentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;
    const roomQueryParams = {
        fields: ["id", "name", "imageUrl1", "availableStartMinute", "baseHourlyRate", "operatingHours", "reservationReleaseDateTime"],
    };
    const roomQueryString = buildQueryString(roomQueryParams);
    const currentRoom: RoomReservationInfo = await getRoom(roomId, roomQueryString);

    return (
        <RoomProvider currentRoom={currentRoom}>
            <ReservationContentSelectedRoom>{children}</ReservationContentSelectedRoom>
        </RoomProvider>
    );
}
