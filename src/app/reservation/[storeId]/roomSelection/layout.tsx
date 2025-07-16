import { RoomProvider } from "@/features/reservation/roomSelection/contexts/RoomContext";
import { ReservationContentRoomSelection } from "@/features/reservation/roomSelection/components/ReservationContentRoomSelection";
import { buildQueryString } from "@/utils/buildQueryString";
import { getRooms } from "@/features/entries/room/api";
import { RoomReservationInfo } from "@/features/entries/room/types";

export default async function ReservationContentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const roomQueryParams = {
        fields: ["id", "name", "imageUrl1", "availableStartMinute", "baseHourlyRate", "operatingHours", "reservationReleaseDateTime"],
    };
    const roomQueryString = buildQueryString(roomQueryParams);
    const rooms: RoomReservationInfo[] = await getRooms(storeId, roomQueryString);

    return (
        <RoomProvider rooms={rooms}>
            <ReservationContentRoomSelection>{children}</ReservationContentRoomSelection>
        </RoomProvider>
    );
}
