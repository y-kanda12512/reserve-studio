import { getReservation } from "@/features/entries/reservation/api";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { ReservationCancelComponent } from "@/features/mypage/reservations/components/ReservationCancelComponent";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";
import "dayjs/locale/ja";
import dayjs from "dayjs";

dayjs.locale("ja");

const initialQueryParams = {
    fields: ["id", "storeName", "roomName", "startTime", "endTime", "participantCount", "storeHasParking", "reservationPackName", "equipmentId", "equipmentName", "equipmentQuantity", "equipmentRentalFee", "discountRoomAmount", "baseRoomAmount", "taxAmount", "totalAmount", "paymentMethodName", "userName", "userNameKana", "userPostalCode", "userAddress", "userPhoneNumber"],
};
const reservationQueryString = buildQueryString(initialQueryParams);

export const generateMetadata = async ({ params }: { params: Promise<{ reservationId: string }> }): Promise<Metadata> => {
    const { reservationId } = await params;
    const reservation: UserReservationDetail = await getReservation(reservationId, reservationQueryString);
    const startTime = dayjs(reservation.startTime).format("YYYY年M月D日 (dd) HH時mm分");
    const endTime = dayjs(reservation.endTime).format("YYYY年M月D日 (dd) HH時mm分");
    const storeRoomName = `${reservation.storeName} ${reservation.roomName}`;
    const formattedReservationDateRange = `${startTime}〜${endTime}`;

    return Meta({
        title: `予約キャンセル ${storeRoomName} ${formattedReservationDateRange}`,
        description: `予約キャンセル ${storeRoomName} ${formattedReservationDateRange} 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。`,
        url: `/mypage/reservations/detail/${reservationId}/cancel`,
    });
};

export default async function MypageReservationCancelPage({ params }: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await params;

    const reservation: UserReservationDetail = await getReservation(reservationId, reservationQueryString);

    return <ReservationCancelComponent reservation={reservation} />;
}
