import { PaymentComponent } from "@/features/reservation/common/payment/components/PaymentComponent";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;

    return Meta({
        title: "お支払い選択",
        description: "お支払い選択 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/payment`,
    });
};

export default async function ReservationPaymentPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/result`;
    const prevPath = `/reservation/${storeId}/${roomId}/options`;

    return (
        <>
            <AuthRedirectLogin />
            <PaymentComponent redirectPath={redirectPath} prevPath={prevPath} />
        </>
    );
}
