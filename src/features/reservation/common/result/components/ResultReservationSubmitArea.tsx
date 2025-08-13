"use client";

import { Button } from "@/components/elements/button";
import { Spinner } from "@/components/elements/spinner/Spinner";
import { useSubmitAreaObserver } from "@/hooks/useSubmitAreaObserver";
import { useRouter } from "next/navigation";

type Props = {
    privacyCheck: boolean;
    handleSubmit: () => void;
    prevPath: string;
    isLoading: boolean;
};

export const ResultReservationSubmitArea = ({ privacyCheck, handleSubmit, prevPath, isLoading }: Props) => {
    useSubmitAreaObserver();
    const router = useRouter();

    return (
        <>
            <div className="submit-area res-info-form__submit-area fixed bottom-0 left-0 w-full bg-white opacity-0 transition-all duration-300 ease-linear z-[100] js-show:opacity-100 js-show">
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-y-5 lg:gap-y-0 lg:gap-x-5 p-5 lg:px-5 lg:py-10 max-w-[800px] mx-auto border-accent">
                    <div className="block relative pl-4 text-accent text-sm font-light transition-opacity duration-300 hover:opacity-70 before:content-[''] before:absolute before:w-[8px] before:h-[13px] before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                        <button type="button" className="text-accent" onClick={() => router.push(prevPath)}>
                            お支払いに戻る
                        </button>
                    </div>
                    <div className="w-full lg:max-w-[320px]">
                        <Button isDisabled={!privacyCheck || isLoading} onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                            {isLoading ? "予約処理中" : "予約確定"}
                        </Button>
                    </div>
                </div>
            </div>
            <Spinner isLoading={isLoading} />
        </>
    );
};
