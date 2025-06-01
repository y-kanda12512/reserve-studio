"use client";

import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { buildQueryString } from "@/utils/buildQueryString";
import { getRooms } from "@/features/entries/room/api";
import { RoomReservationInfo } from "@/features/entries/room/types";

type RoomContextType = {
    rooms: RoomReservationInfo[] | null;
    currentRoom: RoomReservationInfo | null;
    setCurrentRoom: Dispatch<SetStateAction<RoomReservationInfo | null>>;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children }: { children: React.ReactNode }) => {
    const { storeId } = useParams();
    const [rooms, setRooms] = useState<RoomReservationInfo[] | null>(null);
    const [currentRoom, setCurrentRoom] = useState<RoomReservationInfo | null>(null);

    const initialQueryParams = {
        fields: ["id", "name", "imageUrl1", "operatingHourStart", "operatingHourEnd", "fllorArea", "availableStartMinute", "amount"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchRooms = async () => {
                try {
                    const res = await getRooms(storeId, qs);

                    if (!res.ok) {
                        throw new Error(`Failed to fetch room: ${res.status}`);
                    }

                    const data: RoomReservationInfo[] = await res.json();
                    console.log("fetchしたスタジオデータ（複数）の中身", data);
                    setRooms(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchRooms();
        }
    }, [storeId, qs]);

    return <RoomContext.Provider value={{ rooms, currentRoom, setCurrentRoom }}>{children}</RoomContext.Provider>;
};

export const useRoom = () => {
    const context = useContext(RoomContext);
    if (!context) {
        throw new Error("useRoom must be used within a RoomProvider");
    }
    return context;
};
