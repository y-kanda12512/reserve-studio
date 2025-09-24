"use client";

import { Button } from "@/components/elements/button";
import { useRouter } from "next/navigation";
import React from "react";
import { ReservationSubmitComponent } from "../../components/ReservationSubmitComponent";

type Props = {
    handleClick: () => void;
    prevPath: string;
};

export const PaymentReservationSubmitArea = ({ handleClick, prevPath }: Props) => {
    const router = useRouter();

    return (
        <ReservationSubmitComponent>
            <div className="block relative pl-4 text-[#3c5ada] text-sm font-light transition-opacity duration-300 hover:opacity-70 before:content-[''] before:absolute before:w-[8px] before:h-[13px] before:left-0 before:top-1/2 before:-translate-y-1/2 before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                <button type="button" className="text-accent" onClick={() => router.push(prevPath)}>
                    オプション機材選択に戻る
                </button>
            </div>
            <div className="w-full lg:max-w-[320px]">
                <Button onClick={handleClick} onContextMenu={(e) => e.preventDefault()}>
                    最終確認画面へ
                </Button>
            </div>
        </ReservationSubmitComponent>
    );
};
