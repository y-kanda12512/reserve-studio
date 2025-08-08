import { getStoreReservationInfo } from "@/features/entries/store/api";
import { StoreReservationInfo } from "@/features/entries/store/types";
import { ReservationProvider } from "@/features/reservation/common/contexts/ReservationContext";
import { StoreProvider } from "@/features/reservation/common/contexts/StoreContext";

export default async function ReservationProviderLayout({ children, params }: { children: React.ReactNode; params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const currentStore = await getStoreReservationInfo(storeId);
    const testStore: StoreReservationInfo = {
        id: "3e6b1a2f-5f99-47ab-ba36-a472b254e100",
        name: "test",
        hasParking: false,
        isShowPhoneIcon: true,
        phoneIconDisplayDelayTime: 60,
        phoneNumber: "1145141919810",
    };

    return (
        <StoreProvider currentStore={testStore}>
            <ReservationProvider>
                <div className="pb-[60px] lg:pb-[100px]">
                    <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-6 gap-y-6 lg:mt-10">
                        <div className="w-full">{children}</div>
                    </div>
                </div>
            </ReservationProvider>
        </StoreProvider>
    );
}
