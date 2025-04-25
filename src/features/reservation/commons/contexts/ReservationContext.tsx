"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { PaymentMethod } from "@/constants/paymentMethod";
import { ReservationOption } from "../options/types/reservationOption";

// ReservationData 型の定義
export type ReservationData = {
    // STEP1
    selectedDate: string;
    reservationStartTime: string;
    reservationEndTime: string;
    numberOfPeoPle: number;
    baseTotalAmount: number;
    amountPlan?: string;

    // STEP2
    options: ReservationOption[];
    optionTotalAmount: number;
    amountExcludingTax: number;
    consumptionTaxAmount: number;
    resultAmount: number;

    // STEP3
    paymentMethod: PaymentMethod;

    // STEP3で新しいクレカを登録する場合
    newCreditCardNumber: string;
    newCreditCardExpiryYear: number;
    newCreditCardExpiryMonth: number;
    newCreditCardExpiryUserName: string;
};

export const defaultData: ReservationData = {
    selectedDate: "",
    reservationStartTime: "",
    reservationEndTime: "",
    numberOfPeoPle: 1,
    baseTotalAmount: 0,
    amountPlan: "basic",
    options: [],
    optionTotalAmount: 0,
    amountExcludingTax: 0,
    consumptionTaxAmount: 0,
    resultAmount: 0,
    paymentMethod: PaymentMethod.LocalPayment,
    newCreditCardNumber: "",
    newCreditCardExpiryYear: 0,
    newCreditCardExpiryMonth: 0,
    newCreditCardExpiryUserName: "",
};

interface ReservationContextProps {
    reservationData: ReservationData;
    defaultData: ReservationData;
    setReservationData: (data: Partial<ReservationData>) => void;
}

const ReservationContext = createContext<ReservationContextProps>({
    reservationData: defaultData,
    defaultData: defaultData,
    setReservationData: () => {},
});

export const ReservationProvider = ({ children }: { children: ReactNode }) => {
    const [reservationData, setReservationDataState] = useState<ReservationData>(() => {
        if (typeof window !== "undefined") {
            const stored = localStorage.getItem("reservationData");
            return stored ? JSON.parse(stored) : defaultData;
        }
        return defaultData;
    });

    useEffect(() => {
        localStorage.setItem("reservationData", JSON.stringify(reservationData));
    }, [reservationData]);

    const setReservationData = (data: Partial<ReservationData>) => {
        setReservationDataState((prev) => ({
            ...prev,
            ...data,
        }));
    };

    return <ReservationContext.Provider value={{ reservationData, defaultData, setReservationData }}>{children}</ReservationContext.Provider>;
};

export const useReservation = () => useContext(ReservationContext);
