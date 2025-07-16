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
        <div>
            <p>セッションが切れました</p>
            <p>セッションが終了しました。最初からやり直してください。</p>
            {reservationPath && (
                <Link href={reservationPath!} onClick={handleSubmit} className="text-accent mt-6">
                    最初のページへ戻る
                </Link>
            )}
        </div>
    );
}
