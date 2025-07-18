import { PaymentComponent } from "@/features/reservation/common/payment/components/PaymentComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string }> }): Promise<Metadata> => {
    const { storeId } = await params;

    return Meta({
        title: "お支払い選択",
        description: "お支払い選択 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/roomSelection/payment`,
    });
};

export default async function ReservationPaymentPage({ params }: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await params;
    const redirectPath = `/reservation/${storeId}/roomSelection/result`;
    const prevPath = `/reservation/${storeId}/roomSelection/options`;

    return <PaymentComponent redirectPath={redirectPath} prevPath={prevPath} />;
}
