import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React from "react";

export const ReservationSubmitArea = ({ onSubmit }: { onSubmit: () => boolean }) => {
    const router = useRouter();
    const params = useParams();
    const { studioId } = params;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        const valid = onSubmit();
        if (valid) {
            router.push(`/reservation/${studioId}/result`);
        } else {
            e.preventDefault();
        }
    };

    return (
        <div className="w-full fixed bottom-0 left-0 bg-white p-[20px] z-10">
            <div className="flex justify-between">
                <button type="button" className="p-10 text-accent" onClick={() => window.history.back()}>
                    内容確認に戻る
                </button>
                <button type="button" className="reservation-submit-button p-10 bg-accent text-white" onClick={handleClick} onContextMenu={(e) => e.preventDefault()}>
                    最終確認画面へ
                </button>
            </div>
        </div>
    );
};
