import { AvailabilityComponent } from "@/features/reservation/selectedRoom/availability/components/AvailabilityComponent";

export default async function ReservationsAvailabilityPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/options`;

    return (
        <>
            <AvailabilityComponent redirectPath={redirectPath} />
        </>
    );
}
