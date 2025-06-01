"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { buildQueryString } from "@/utils/buildQueryString";
import { getRoom } from "@/features/entries/room/api";
import { RoomReservationInfo } from "@/features/entries/room/types";

type RoomContextType = {
    currentRoom: RoomReservationInfo | null;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children }: { children: React.ReactNode }) => {
    const { roomId } = useParams();
    const [currentRoom, setCurrentRoom] = useState<RoomReservationInfo | null>(null);

    const initialQueryParams = {
        fields: ["id", "name", "imageUrl1", "operatingHourStart", "operatingHourEnd", "fllorArea", "availableStartMinute", "amount"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (roomId && typeof roomId === "string") {
            const fetchRooms = async () => {
                try {
                    const res = await getRoom(roomId, qs);

                    if (!res.ok) {
                        throw new Error(`Failed to fetch room: ${res.status}`);
                    }

                    const data: RoomReservationInfo = await res.json();
                    console.log("fetchしたスタジオデータの中身", data);
                    setCurrentRoom(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchRooms();
        }
    }, [roomId, qs]);

    return <RoomContext.Provider value={{ currentRoom }}>{children}</RoomContext.Provider>;
};

export const useRoom = () => {
    const context = useContext(RoomContext);
    if (!context) {
        throw new Error("useRoom must be used within a RoomProvider");
    }
    return context;
};
