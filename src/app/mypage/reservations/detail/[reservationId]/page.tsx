import { getReservation } from "@/features/entries/reservation/api";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { ReservationDetailComponent } from "@/features/mypage/reservations/components/ReservationDetailComponent";
import { buildQueryString } from "@/utils/buildQueryString";

export default async function MypageReservationDetailPage({ params }: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await params;
    const reservationQueryParams = {
        fields: [
            "id",
            "storeName",
            "storePhone",
            "roomName",
            "status",
            "startTime",
            "endTime",
            "participantCount",
            "storeHasParking",
            "reservationPackName",
            "equipmentId",
            "equipmentName",
            "equipmentQuantity",
            "equipmentRentalFee",
            "discountRoomAmount",
            "baseRoomAmount",
            "taxAmount",
            "totalAmount",
            "paymentMethodName",
            "userName",
            "userNameKana",
            "userPostalCode",
            "userAddress",
            "userPhoneNumber",
        ],
    };
    const reservationQueryString = buildQueryString(reservationQueryParams);

    const reservation: UserReservationDetail = await getReservation(reservationId, reservationQueryString);

    return <ReservationDetailComponent reservation={reservation} />;
}
