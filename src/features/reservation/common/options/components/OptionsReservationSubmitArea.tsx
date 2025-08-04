"use client";

import { Button } from "@/components/elements/button";
import { useSubmitAreaObserver } from "@/hooks/useSubmitAreaObserver";
import { useRouter } from "next/navigation";

type Props = {
    handleSubmit: (e: React.MouseEvent<HTMLButtonElement>) => void;
    prevPath: string;
};

export const OptionsReservationSubmitArea = ({ handleSubmit, prevPath }: Props) => {
    useSubmitAreaObserver();
    const router = useRouter();

    return (
        <div className="submit-area res-info-form__submit-area fixed bottom-0 left-0 w-full bg-white opacity-0 transition-all duration-300 ease-linear z-[100] js-show:opacity-100 js-show">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-y-5 lg:gap-y-0 lg:gap-x-5 p-5 lg:px-5 lg:py-10 max-w-[800px] mx-auto border-accent">
                <div className="block relative pl-4 text-accent text-sm font-light transition-opacity duration-300 hover:opacity-70 before:content-[''] before:absolute before:w-[8px] before:h-[13px] before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                    <button type="button" className="text-accent" onClick={() => router.push(prevPath)}>
                        内容確認に戻る
                    </button>
                </div>
                <div className="w-full lg:max-w-[320px]">
                    <Button onClick={handleSubmit} onContextMenu={(e) => e.preventDefault()}>
                        支払い情報へ
                    </Button>
                </div>
            </div>
        </div>
    );
};
