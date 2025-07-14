import { getReservation } from "@/features/entries/reservation/api";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { ReservationDetailComponent } from "@/features/mypage/reservations/components/ReservationDetailComponent";
import { buildQueryString } from "@/utils/buildQueryString";

export default async function MypageReservationDetailPage({ params }: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await params;
    const reservationQueryParams = {
        fields: [
            "id",
            "reservationNumber",
            "storeName",
            "storePostalCode",
            "storeAddress",
            "companyInvoiceRegistrationNumber",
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
            "baseRoomAmount",
            "taxRate",
            "taxAmount",
            "subtotalAmount",
            "totalAmount",
            "paymentMethodName",
            "userName",
            "userNameKana",
            "userPostalCode",
            "userAddress",
            "userPhoneNumber",
            "isReceiptIssued",
        ],
    };
    const reservationQueryString = buildQueryString(reservationQueryParams);

    const reservation: UserReservationDetail = await getReservation(reservationId, reservationQueryString);

    return <ReservationDetailComponent reservation={reservation} />;
}
