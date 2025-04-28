"use client";

import { removeReservationUrlPath } from "@/features/reservation/commons/utils/reservaionLocalStorageUtils";
import Link from "next/link";

export default function ReservationSessionExpiredPage() {
    const reservaitonPath = localStorage.getItem("reservationRoutePath");

    const handleSubmit = () => {
        if (reservaitonPath) {
            removeReservationUrlPath(reservaitonPath);
        }
    };

    return (
        <div>
            <p>セッションが切れました</p>
            <p>セッションが終了しました。最初からやり直してください。</p>
            {reservaitonPath && (
                <Link href={reservaitonPath!} onClick={handleSubmit} className="text-accent mt-6">
                    最初のページへ戻る
                </Link>
            )}
        </div>
    );
}
