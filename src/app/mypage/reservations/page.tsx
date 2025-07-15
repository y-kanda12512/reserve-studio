import { getUserReservations } from "@/features/entries/reservation/api";
import { UserReservation } from "@/features/entries/reservation/types";
import ReservationList from "@/features/mypage/reservations/components/ReservationList";
import { buildQueryString } from "@/utils/buildQueryString";
import { getIdToken } from "@/utils/getIdToken";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "予約の確認",
        description: "予約の確認 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/mypage/reservations",
    });

export default async function MypageReservationsPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");

    const idToken = await getIdToken();
    const reservationsQueryParams = {
        status: "confirmed,completed,cancelled",
        includeStats: false,
        fields: ["id", "reservationNumber", "storeId", "roomId", "status", "startTime", "endTime", "participantCount", "totalAmount", "paymentMethodCode", "storeName", "storePhone", "roomName", "roomImageUrl", "prefectureName", "areaName"],
    };

    const reservationsQueryString = buildQueryString(reservationsQueryParams);
    const reservations: UserReservation[] = await getUserReservations(userId, reservationsQueryString, idToken);

    return <ReservationList reservations={reservations} />;
}
