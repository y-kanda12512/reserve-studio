import { getReservation } from "@/features/entries/reservation/api";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { ReservationCancelComponent } from "@/features/mypage/reservations/components/ReservationCancelComponent";
import { buildQueryString } from "@/utils/buildQueryString";

export default async function MypageReservationCancelPage({ params }: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await params;
    const initialQueryParams = {
        fields: ["id", "storeName", "roomName", "startTime", "endTime", "participantCount", "storeHasParking", "reservationPackName", "equipmentId", "equipmentName", "equipmentQuantity", "equipmentRentalFee", "discountRoomAmount", "baseRoomAmount", "taxAmount", "totalAmount", "paymentMethodName", "userName", "userNameKana", "userPostalCode", "userAddress", "userPhoneNumber"],
    };
    const reservationQueryString = buildQueryString(initialQueryParams);

    const reservation: UserReservationDetail = await getReservation(reservationId, reservationQueryString);

    return <ReservationCancelComponent reservation={reservation} />;
}
