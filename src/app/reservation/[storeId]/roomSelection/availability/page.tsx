import { AvailabilityComponent } from "@/features/reservation/roomSelection/availability/components/AvailabilityComponent";

export default async function ReservationsAvailabilityPage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const redirectPath = `/reservation/${storeId}/roomSelection/options`;

    return <AvailabilityComponent redirectPath={redirectPath} />;
}
