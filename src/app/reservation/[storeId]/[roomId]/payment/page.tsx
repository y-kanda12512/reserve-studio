import { PaymentComponent } from "@/features/reservation/common/payment/components/PaymentComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;

    return Meta({
        title: "お支払い選択",
        description: "お支払い選択 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/payment`,
    });
};

export default async function ReservationPaymentPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");
    const { storeId, roomId } = await params;
    const redirectPath = `/reservation/${storeId}/${roomId}/result`;
    const prevPath = `/reservation/${storeId}/${roomId}/options`;

    return <PaymentComponent redirectPath={redirectPath} prevPath={prevPath} />;
}
