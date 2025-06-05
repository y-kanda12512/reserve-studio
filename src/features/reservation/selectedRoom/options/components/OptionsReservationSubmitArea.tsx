import { useRouter } from "next/navigation";
import { Button } from "@/components/elements/button/Button";
import { useReservation } from "@/features/reservation/common/contexts/ReservationContext";
import { useStore } from "@/features/reservation/common/contexts/StoreContext";
import { useRoom } from "../../contexts/RoomContext";
import { useSubmitAreaObserver } from "@/features/reservation/common/hooks/useSubmitAreaObserver";

export const OptionsReservationSubmitArea = () => {
    const { reservationData } = useReservation();
    const router = useRouter();
    const { currentStore } = useStore();
    const { currentRoom } = useRoom();

    useSubmitAreaObserver();

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!reservationData.options || reservationData.options.length === 0) {
            e.preventDefault();
            const answer = confirm("オプション機材が選択されていませんがよろしいですか？");
            if (!answer) return;
        }

        localStorage.removeItem("currentReservationUrl");

        router.push(`/reservation/${currentStore?.id}/${currentRoom?.id}/payment`);
    };

    return (
        <div className="res-info-form__submit-area fixed bottom-0 left-0 w-full bg-white opacity-0 transition-all duration-300 ease-linear z-[100] js-show:opacity-100 js-show">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-y-5 lg:gap-y-0 lg:gap-x-5 p-5 lg:px-5 lg:py-10 max-w-[800px] mx-auto border-accent">
                <div className="block relative pl-4 text-accent text-sm font-light transition-opacity duration-300 hover:opacity-70 before:content-[''] before:absolute before:w-[8px] before:h-[13px] before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                    <button type="button" className="text-accent" onClick={() => window.history.back()}>
                        内容確認に戻る
                    </button>
                </div>
                <div className="w-full lg:max-w-[320px]">
                    <Button onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                        選択の日付で予約する
                    </Button>
                </div>
            </div>
        </div>
    );
};
