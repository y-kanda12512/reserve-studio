import { ResultRecordCommon } from "@/features/reservation/common/components/ResultRecordCommon";
import { getDate, getMonth, getWeekday } from "@/utils/dateUtils";
import { useReservation } from "../contexts/ReservationContext";
import { ResultRecordOptionItem } from "./ResultRecordOptionItem";

export const ResultList = () => {
    const { reservationData } = useReservation();

    return (
        <div className="mt-[60px] lg:mt-[80px]">
            <h2 className="text-[18px] font-semibold">金額</h2>
            <div className="p-2 mt-[14px] bg-lightGray4 rounded lg:mt-[24px]">
                <div className="flex flex-col p-[14px] gap-y-4 bg-white rounded">
                    <ResultRecordCommon
                        label="利用日時"
                        value={`${reservationData.selectedDate.split("-")[0]}/${getMonth(reservationData.selectedDate)}/${getDate(reservationData.selectedDate)} (${getWeekday(reservationData.selectedDate)}) ${reservationData.startTimeOnly && reservationData.startTimeOnly !== "--:--" && reservationData.startTimeOnly} 〜 ${
                            reservationData.endTimeOnly && reservationData.endTimeOnly !== "--:--" && reservationData.endTimeOnly
                        }`}
                        isDayInfo={true}
                    />
                    <ResultRecordCommon label={`スタジオ料金 ${reservationData.participantCount}名`} value={`¥${reservationData.baseTotalAmount.toString()}`} />
                    <ResultRecordOptionItem />
                    <ResultRecordCommon label="税別" value={`¥${reservationData.amountExcludingTax.toString()}`} />
                    <ResultRecordCommon label="消費税" value={`¥${reservationData.taxAmount.toString()}`} />
                    <ResultRecordCommon label="合計金額" value={`¥${reservationData.totalAmount.toString()}`} />
                </div>
            </div>
        </div>
    );
};
