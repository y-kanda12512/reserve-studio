"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { PaymentMethod } from "@/constants/paymentMethod";
import { ReservationData } from "@/features/reservation/common/types/reservationData";

export const defaultData: ReservationData = {
    selectedDate: "",
    startTime: "",
    endTime: "",
    participantCount: 1,
    packName: null,
    packId: null,
    startTimeOnly: "",
    endTimeOnly: "",
    options: [],
    paymentMethod: PaymentMethod.WebPayment,
    regularAmount: 0,
    rentalAmount: 0,
    equipmentRentalAmount: 0,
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

export const useReservationContext = () => useContext(ReservationContext);
