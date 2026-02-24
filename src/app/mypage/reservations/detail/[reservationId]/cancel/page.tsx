import { getUserReservationDetail } from "@/features/entries/reservation/api";
import { ReservationCancelComponent } from "@/features/mypage/reservations/components/ReservationCancelComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import "dayjs/locale/ja";
import dayjs from "dayjs";

dayjs.locale("ja");

export const generateMetadata = async ({ params }: { params: Promise<{ reservationId: string }> }): Promise<Metadata> => {
    const { reservationId } = await params;
    const reservation = await getUserReservationDetail(reservationId);
    const startTime = dayjs(reservation.startTime).format("YYYY年M月D日 (dd) HH時mm分");
    const endTime = dayjs(reservation.endTime).format("YYYY年M月D日 (dd) HH時mm分");
    const storeRoomName = `${reservation.storeName} ${reservation.roomName}`;
    const formattedReservationDateRange = `${startTime}〜${endTime}`;

    return Meta({
        title: `予約キャンセル ${storeRoomName} ${formattedReservationDateRange}`,
        description: `予約キャンセル ${storeRoomName} ${formattedReservationDateRange} 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。`,
        url: `/mypage/reservations/detail/${reservationId}/cancel`,
    });
};

export default async function MypageReservationCancelPage({ params }: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await params;
    const reservation = await getUserReservationDetail(reservationId);

    return <ReservationCancelComponent reservation={reservation} />;
}
