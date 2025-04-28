"use client";

import { removeReservationUrlPath } from "@/features/reservation/commons/utils/reservaionLocalStorageUtils";
import Link from "next/link";

export default function ReservationOrderErrorPage() {
    const reservaitonPath = localStorage.getItem("reservationRoutePath");

    const handleSubmit = () => {
        if (reservaitonPath) {
            removeReservationUrlPath(reservaitonPath);
        }
    };

    return (
        <>
            <p>予約は「日付選択」「オプション機材選択」「支払い方法選択」「予約情報確認」の順で進んでください</p>
            {reservaitonPath && (
                <Link href={reservaitonPath!} onClick={handleSubmit} className="text-accent mt-6">
                    最初のページへ戻る
                </Link>
            )}
        </>
    );
}
