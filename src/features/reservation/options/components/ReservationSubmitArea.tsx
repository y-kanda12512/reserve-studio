import { useReservation } from "@/contexts/ReservationContext";
import { useParams, useRouter } from "next/navigation";

export const ReservationSubmitArea = () => {
    const params = useParams();
    const { studioId } = params;
    const router = useRouter();
    const { reservationData } = useReservation();

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!reservationData.options || reservationData.options.length === 0) {
            e.preventDefault(); // リンクの遷移を阻止
            const answer = confirm("オプション機材が選択されていませんがよろしいですか？");
            if (!answer) return; // キャンセルした場合は処理を終了
        }

        router.push(`/reservation/${studioId}/payment`);
    };

    return (
        <div className="w-full fixed bottom-[0] left-[0] bg-white p-[20px] z-10">
            <div className="flex justify-between">
                <button type="button" className="p-10 text-[#3C5ADA]" onClick={() => window.history.back()}>
                    日付選択に戻る
                </button>
                <button type="button" className="reservation-submit-button p-10 bg-[#3C5ADA] text-white" onClick={handleSubmit}>
                    支払い情報へ
                </button>
            </div>
        </div>
    );
};
