import { RoomProvider } from "@/features/reservation/roomSelection/contexts/RoomContext";
import { ReservationContentRoomSelection } from "@/features/reservation/roomSelection/components/ReservationContentRoomSelection";
import { getRoomsReservationInfo } from "@/features/entries/room/api";

export default async function ReservationContentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const rooms = await getRoomsReservationInfo(storeId);

    return (
        <RoomProvider rooms={rooms}>
            <ReservationContentRoomSelection>{children}</ReservationContentRoomSelection>
        </RoomProvider>
    );
}
