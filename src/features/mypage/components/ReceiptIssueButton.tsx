"use client";

import { useState } from "react";
import { BlobProvider } from "@react-pdf/renderer";
import { ReceiptPDF } from "./ReceiptPDF";
import { useMypageContext } from "../contexts/MypageContext";
import { UserReservationDetail } from "@/features/entries/reservation/types";
import { patchReservation } from "@/features/entries/reservation/api";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";

type Props = {
    reservation: UserReservationDetail;
};

export const ReceiptIssueButton = ({ reservation }: Props) => {
    const { profileData } = useMypageContext();
    const [issued, setIssued] = useState<boolean>(reservation.isReceiptIssued);

    const disabledBeforeLoad = !profileData;

    if (!profileData) {
        return <p>プロフィール読込中...</p>;
    }

    return (
        <BlobProvider document={profileData ? <ReceiptPDF profileData={profileData} reservation={reservation} /> : <></>}>
            {({ url, loading }) => {
                const disabled = disabledBeforeLoad || issued || loading;

                const handleClick = async () => {
                    if (disabled || !url) return;
                    window.open(url, "_blank", "noopener,noreferrer");
                    setIssued(true);

                    try {
                        const idToken = await getIdTokenByClient();
                        if (!idToken) return;

                        await patchReservation(reservation.id, idToken, { isReceiptIssued: true });
                    } catch (error: unknown) {
                        console.log("予約のpatch処理に失敗しました。", error);
                    }
                };

                return (
                    <button className={`w-full py-3 px-2 rounded-lg border border-accent text-white text-base transition-colors transition-opacity duration-200 bg-accent hover:opacity-70 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`} onClick={handleClick} disabled={disabled}>
                        {issued ? "領収書発行済み" : disabledBeforeLoad ? "プロフィール読込中..." : "領収書を発行する"}
                    </button>
                );
            }}
        </BlobProvider>
    );
};
