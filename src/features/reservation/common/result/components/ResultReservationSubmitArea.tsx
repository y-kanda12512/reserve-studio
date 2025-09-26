"use client";

import { Button } from "@/components/elements/button";
import { useRouter } from "next/navigation";
import { ReservationSubmitComponent } from "../../components/ReservationSubmitComponent";
import { FullscreenSpinner } from "@/components/elements/spinner";

type Props = {
    privacyCheck: boolean;
    handleSubmit: () => void;
    prevPath: string;
    isLoading: boolean;
};

export const ResultReservationSubmitArea = ({ privacyCheck, handleSubmit, prevPath, isLoading }: Props) => {
    const router = useRouter();

    return (
        <>
            <ReservationSubmitComponent>
                <div className="block relative pl-4 text-accent text-sm font-light transition-opacity duration-300 hover:opacity-70 before:content-[''] before:absolute before:w-[8px] before:h-[13px] before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                    <button type="button" className="text-accent" onClick={() => router.push(prevPath)}>
                        お支払い選択に戻る
                    </button>
                </div>
                <div className="w-full lg:max-w-[320px]">
                    <Button isDisabled={!privacyCheck || isLoading} onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                        予約確定
                    </Button>
                </div>
            </ReservationSubmitComponent>
            <FullscreenSpinner isLoading={isLoading} />
        </>
    );
};
