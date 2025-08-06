import { RoomProvider } from "@/features/reservation/selectedRoom/contexts/RoomContext";
import { getRoomReservationInfo } from "@/features/entries/room/api";
import { ReservationContentSelectedRoom } from "@/features/reservation/selectedRoom/components/ReservationContentSelectedRoom";
import { OperatingHours, RoomReservationInfo } from "@/features/entries/room/types";

export default async function ReservationContentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;
    const currentRoom = await getRoomReservationInfo(roomId);

    const testRoom: RoomReservationInfo = {
        id: "e8a5b98d-0ed2-4f98-a96a-454328f5d500",
        name: "Bスタジオ",
        imageUrl1: "https://img-dev.blastout.net/rooms/e8a5b98d-0ed2-4f98-a96a-454328f5d500/image1_5cf84d81-1fc9-4961-810f-0c632225f7b7.jpeg",
        availableStartMinute: "30",
        baseHourlyRate: 3000,
        operatingHours: {
            sun: {
                weekdayType: "weekday",
                startTime: 10.25,
                endTime: 28,
                isClosed: false,
            },
            mon: {
                weekdayType: "weekday",
                startTime: 10.5,
                endTime: 28,
                isClosed: false,
            },
            thu: {
                weekdayType: "weekday",
                startTime: 10.75,
                endTime: 28,
                isClosed: false,
            },
            wed: {
                weekdayType: "weekday",
                startTime: 11,
                endTime: 28,
                isClosed: false,
            },
            tue: {
                weekdayType: "weekday",
                startTime: 10.25,
                endTime: 28,
                isClosed: false,
            },
            fri: {
                weekdayType: "weekday",
                startTime: 10.5,
                endTime: 28,
                isClosed: false,
            },
            sat: {
                weekdayType: "weekday",
                startTime: 10.75,
                endTime: 28,
                isClosed: false,
            },
            holiday: {
                weekdayType: "holiday",
                startTime: 10,
                endTime: 28,
                isClosed: true,
            },
        } satisfies OperatingHours,
        reservationReleaseDateTime: "2025-08-31 00:00:00",

        // 最小の予約時間
        minReservationMinutes: 60,
        // 予約分単位
        reservationUnitMinutes: 60,
    };

    return (
        <RoomProvider currentRoom={testRoom}>
            <ReservationContentSelectedRoom>{children}</ReservationContentSelectedRoom>
        </RoomProvider>
    );
}
