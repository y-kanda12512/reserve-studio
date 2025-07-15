"use client";

import { removeReservationUrlPath } from "@/features/reservation/common/utils/reservaionLocalStorageUtils";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";

export const generateMetadata = async (): Promise<Metadata> => {
    return Meta({
        title: "予約セッションエラー",
        description: "予約セッションエラー | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/sessionError`,
    });
};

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
