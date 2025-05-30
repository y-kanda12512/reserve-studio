"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { PaymentMethod } from "@/constants/paymentMethod";
import { ReservationOption } from "../options/types/reservationOption";

// ReservationData 型の定義
export type ReservationData = {
    // STEP1
    selectedDate: string;
    startTime?: string;
    endTime?: string;
    participantCount: number;
    baseTotalAmount: number;
    packName?: string | null;
    packId: string | null;

    // 予約の開始時刻と終了時刻（HH:MMの形式）
    startTimeOnly?: string;
    endTimeOnly?: string;

    // post用で入れる
    regularAmount: number;

    // STEP2
    options: ReservationOption[];
    optionTotalAmount: number;
    amountExcludingTax: number;
    taxAmount: number;
    totalAmount: number;

    // STEP3
    paymentMethod: PaymentMethod;

    // STEP3で新しいクレカを登録する場合
    newCreditCardNumber: string;
    newCreditCardExpiryYear: number;
    newCreditCardExpiryMonth: number;
    newCreditCardExpiryUserName: string;
    newCreditCardCvcCode: string;
};

export const defaultData: ReservationData = {
    selectedDate: "",
    startTime: "",
    endTime: "",
    participantCount: 1,
    baseTotalAmount: 0,
    packName: null,
    packId: "",

    startTimeOnly: "",
    endTimeOnly: "",

    regularAmount: 0,

    options: [],
    optionTotalAmount: 0,
    amountExcludingTax: 0,
    taxAmount: 0,
    totalAmount: 0,

    paymentMethod: PaymentMethod.LocalPayment,
    newCreditCardNumber: "",
    newCreditCardExpiryYear: 0,
    newCreditCardExpiryMonth: 0,
    newCreditCardExpiryUserName: "",
    newCreditCardCvcCode: "",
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
