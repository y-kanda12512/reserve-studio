"use client";

import { removeReservationUrlPath } from "@/features/reservation/common/utils/reservaionLocalStorageUtils";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ReservationSessionExpiredPage() {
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
                    <p className="font-bold text-lg text-center">セッションが終了しました。最初からやり直してください。</p>
                </div>
                {reservationPath && (
                    <Link href={reservationPath!} onClick={handleSubmit} className="w-fit mx-auto text-accent text-center block">
                        最初のページへ戻る
                    </Link>
                )}
            </div>
        </main>
    );
}
