import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";

export const generateMetadata = async ({ params }: { params: Promise<{ roomId: string; storeId: string }> }): Promise<Metadata> => {
    const { roomId, storeId } = await params;

    return Meta({
        title: "予約完了",
        description: "予約完了 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/${storeId}/${roomId}/thanks`,
    });
};

export default async function ReservationThanksPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");

    return (
        <div className="max-w-[656px] py-60 mx-auto px-4">
            <p className="text-center mb-4">予約が完了しました</p>
            <Link href="/mypage/reservations" className="w-fit mx-auto text-accent text-center block">
                マイページへ移動する
            </Link>
        </div>
    );
}
