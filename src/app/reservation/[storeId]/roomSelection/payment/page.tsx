import { PaymentComponent } from "@/features/reservation/common/payment/components/PaymentComponent";

export default async function ReservationPaymentPage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const redirectPath = `/reservation/${storeId}/roomSelection/result`;

    return <PaymentComponent redirectPath={redirectPath} />;
}
