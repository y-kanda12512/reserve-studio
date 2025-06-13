"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { PaymentMethod } from "@/constants/paymentMethod";
import { ReservationOption } from "../options/types/reservationOption";

// ReservationData 型の定義
export type ReservationData = {
    // 選択日付（YYYY-MM-DD形式）
    selectedDate: string;
    // 予約開始時刻
    startTime?: string;
    // 予約終了時刻
    endTime?: string;
    // 予約人数
    participantCount: number;
    // パック名
    packName?: string | null;
    // パックID
    packId: string | null;
    // 予約開始時刻（HH:MMの形式）
    startTimeOnly?: string;
    // 予約終了時刻（HH:MMの形式）
    endTimeOnly?: string;
    // オプション機材リスト
    options: ReservationOption[];
    // 支払い方法
    paymentMethod: PaymentMethod;
    // パック料金割適用前金額
    regularAmount: number;
    // パック料金割適用後金額
    baseTotalAmount: number;
    // オプション機材合計金額
    equipmentRentalAmount: number;
    // 消費税額
    taxAmount: number;
    // 合計金額（税別）
    amountExcludingTax: number;
    // 合計金額（税込）
    totalAmount: number;
};

export const defaultData: ReservationData = {
    selectedDate: "",
    startTime: "",
    endTime: "",
    participantCount: 1,
    packName: null,
    packId: "",
    startTimeOnly: "",
    endTimeOnly: "",
    options: [],
    paymentMethod: PaymentMethod.LocalPayment,
    regularAmount: 0,
    baseTotalAmount: 0,
    equipmentRentalAmount: 0,
    taxAmount: 0,
    amountExcludingTax: 0,
    totalAmount: 0,
};

interface ReservationContextProps {
    reservationData: ReservationData;
    defaultData: ReservationData;
    setReservationData: (data: Partial<ReservationData>) => void;
    ready: boolean;
}

const ReservationContext = createContext<ReservationContextProps>({
    reservationData: defaultData,
    defaultData: defaultData,
    setReservationData: () => {},
    ready: false,
});

export const ReservationProvider = ({ children }: { children: ReactNode }) => {
    const [reservationData, setReservationDataState] = useState<ReservationData>(defaultData);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("reservationData");

        if (stored) {
            setReservationDataState(JSON.parse(stored));
        }
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (hydrated) {
            localStorage.setItem("reservationData", JSON.stringify(reservationData));
        }
    }, [reservationData, hydrated]);

    if (!hydrated) {
        return null;
    }

    const setReservationData = (data: Partial<ReservationData>) => {
        setReservationDataState((prev) => ({
            ...prev,
            ...data,
        }));
    };

    return <ReservationContext.Provider value={{ reservationData, defaultData, setReservationData, ready: hydrated }}>{children}</ReservationContext.Provider>;
};

export const useReservation = () => useContext(ReservationContext);
