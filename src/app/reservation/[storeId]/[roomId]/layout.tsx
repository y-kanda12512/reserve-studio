import { RoomProvider } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { getRoomReservationInfo } from "@/features/entries/room/api";
import { ReservationContentSelectedRoom } from "@/features/reservation/selectedRoom/components/ReservationContentSelectedRoom";

export default async function ReservationContentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;
    const currentRoom = await getRoomReservationInfo(roomId);

    return (
        <RoomProvider currentRoom={currentRoom}>
            <ReservationContentSelectedRoom>{children}</ReservationContentSelectedRoom>
        </RoomProvider>
    );
}
