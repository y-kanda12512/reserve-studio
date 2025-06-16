import { PaymentComponent } from "@/features/reservation/common/payment/components/PaymentComponent";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";

export default async function ReservationPaymentPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/result`;

    return (
        <>
            <AuthRedirectLogin />
            <PaymentComponent redirectPath={redirectPath} />
        </>
    );
}
