"use client";

import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { Room } from "@/types/room";
import { useParams } from "next/navigation";
import { buildQueryString } from "@/utils/buildQueryString";

type RoomContextType = {
    rooms: Room[] | null;
    setRoomId: Dispatch<SetStateAction<string>>;
    currentRoom: Room | null;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children }: { children: React.ReactNode }) => {
    const { storeId } = useParams();
    const [roomId, setRoomId] = useState<string>("1");
    const [rooms, setRooms] = useState<Room[] | null>(null);
    const [currentRoom, setCurrentRoom] = useState<Room | null>(null);

    const initialQueryParams = {
        fields: ["id", "name", "imageUrl1", "businessStartTime", "businessEndTime", "area", "reservationTimeUnit", "amount"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchRooms = async () => {
                try {
                    const response = await fetch(`/api/rooms?${qs}`);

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
    }, [storeId]);

    useEffect(() => {
        if (roomId && typeof roomId === "string") {
            const fetchRooms = async () => {
                try {
                    const response = await fetch(`/api/reservation/room/${roomId}`);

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
    }, [roomId]);

    return <RoomContext.Provider value={{ rooms, setRoomId, currentRoom }}>{children}</RoomContext.Provider>;
};

export const useRoom = () => {
    const context = useContext(RoomContext);
    if (!context) {
        throw new Error("useRoom must be used within a RoomProvider");
    }
    return context;
};
