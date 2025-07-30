"use client";

import { removeReservationUrlPath } from "@/features/reservation/common/utils/reservaionLocalStorageUtils";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ReservationOrderErrorPage() {
    const [reservationPath, setReservationPath] = useState<string | null>(null);

    useEffect(() => {
        setReservationPath(localStorage.getItem("reservationRoutePath"));
    }, []);

    const handleSubmit = () => {
        if (reservationPath) {
            removeReservationUrlPath();
        }
    };

    return (
        <main className="min-h-screen">
            <div className="max-w-[656px] py-60 mx-auto px-4">
                <div className="flex flex-col items-center space-y-4 mb-10">
                    <p className="font-bold text-lg text-center">予約は「日付選択」「オプション機材選択」「支払い方法選択」「予約情報確認」の順で進んでください</p>
                </div>
                {reservationPath && (
                    <Link href={reservationPath!} onClick={handleSubmit} className="text-accent w-full text-center inline-block">
                        最初のページへ戻る
                    </Link>
                )}
            </div>
        </main>
    );
}
