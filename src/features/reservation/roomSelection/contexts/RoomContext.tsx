"use client";

import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { Room } from "@/types/room";
import { useParams } from "next/navigation";
import { buildQueryString } from "@/utils/buildQueryString";

type RoomContextType = {
    rooms: Room[] | null;
    currentRoom: Room | null;
    setCurrentRoom: Dispatch<SetStateAction<Room | null>>;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children }: { children: React.ReactNode }) => {
    const { storeId } = useParams();
    const [rooms, setRooms] = useState<Room[] | null>(null);
    const [currentRoom, setCurrentRoom] = useState<Room | null>(null);

    const initialQueryParams = {
        fields: ["id", "name", "imageUrl1", "operatingHourStart", "operatingHourEnd", "fllorArea", "availableStartMinute", "amount"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchRooms = async () => {
                try {
                    const response = await fetch(`/api/stores/${storeId}/rooms?${qs}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch room: ${response.status}`);
                    }

                    const data: Room[] = await response.json();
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
