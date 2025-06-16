import { getEquipments } from "@/features/entries/equipment/api";
import { StoreInstrument } from "@/features/entries/equipment/types";
import { OptionsComponent } from "@/features/reservation/common/options/components/OptionsComponent";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { buildQueryString } from "@/utils/buildQueryString";

export default async function ReservationOptionPage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const redirectPath = `/reservation/${storeId}/roomSelection/payment`;

    const instrumentsQueryParams = {
        fields: ["id", "equipmentName", "categoryName", "rentalFee", "stockQuantity", "inUseCount"],
    };
    const qs = buildQueryString(instrumentsQueryParams);

    const instruments: StoreInstrument[] = await getEquipments(storeId, qs);
    console.log("instruments:", instruments);

    return (
        <>
            <AuthRedirectLogin />
            <OptionsComponent redirectPath={redirectPath} instruments={instruments} />
        </>
    );
}
