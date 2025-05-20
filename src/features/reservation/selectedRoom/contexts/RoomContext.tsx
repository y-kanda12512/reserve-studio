"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Room } from "@/types/room";
import { useParams } from "next/navigation";
import { buildQueryString } from "@/utils/buildQueryString";

type RoomContextType = {
    currentRoom: Room | null;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children }: { children: React.ReactNode }) => {
    const { roomId } = useParams();
    const [currentRoom, setCurrentRoom] = useState<Room | null>(null);

    const initialQueryParams = {
        fields: ["id", "name", "imageUrl1", "operatingHourStart", "operatingHourEnd", "fllorArea", "availableStartMinute", "amount"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (roomId && typeof roomId === "string") {
            const fetchRooms = async () => {
                try {
                    const response = await fetch(`/api/rooms/${roomId}?${qs}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch room: ${response.status}`);
                    }

                    const data: Room = await response.json();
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
