"use client";

import { removeReservationUrlPath } from "@/features/reservation/common/utils/reservaionLocalStorageUtils";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";

export const generateMetadata = async (): Promise<Metadata> => {
    return Meta({
        title: "予約順エラー",
        description: "予約順エラー | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/reservation/reservationOrderError`,
    });
};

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
        <>
            <p>予約は「日付選択」「オプション機材選択」「支払い方法選択」「予約情報確認」の順で進んでください</p>
            {reservationPath && (
                <Link href={reservationPath!} onClick={handleSubmit} className="text-accent mt-6">
                    最初のページへ戻る
                </Link>
            )}
        </>
    );
}
