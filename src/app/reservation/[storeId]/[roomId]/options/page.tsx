import { getEquipments } from "@/features/entries/equipment/api";
import { StoreInstrument } from "@/features/entries/equipment/types";
import { OptionsComponent } from "@/features/reservation/common/options/components/OptionsComponent";
import { buildQueryString } from "@/utils/buildQueryString";

export default async function ReservationOptionPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/payment`;
    const instrumentsQueryParams = {
        fields: ["id", "equipmentName", "categoryName", "rentalFee", "stockQuantity", "inUseCount"],
    };
    const qs = buildQueryString(instrumentsQueryParams);
    const instruments: StoreInstrument[] = await getEquipments(storeId, qs);

    return <OptionsComponent redirectPath={redirectPath} instruments={instruments} />;
}
