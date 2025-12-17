"use client";

import { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { RoomReservationInfo } from "@/features/entries/room/types";

type RoomContextType = {
    rooms: RoomReservationInfo[];
    currentRoom: RoomReservationInfo | null;
    setCurrentRoom: Dispatch<SetStateAction<RoomReservationInfo | null>>;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children, rooms }: { children: React.ReactNode; rooms: RoomReservationInfo[] }) => {
    const [currentRoom, setCurrentRoom] = useState<RoomReservationInfo | null>(null);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        if (hydrated || rooms.length === 0) return;
        const stored = localStorage.getItem("currentRoom");

        if (stored) {
            const parsedRoom: RoomReservationInfo = JSON.parse(stored);
            const foundRoom = rooms.find((room) => room.id === parsedRoom.id);
            if (foundRoom) {
                setCurrentRoom(foundRoom);
            } else {
                setCurrentRoom(rooms[0]);
            }
        } else {
            setCurrentRoom(rooms[0]);
        }
        setHydrated(true);
    }, [rooms, hydrated]);

    useEffect(() => {
        if (hydrated) {
            if (currentRoom) {
                localStorage.setItem("currentRoom", JSON.stringify(currentRoom));
            } else {
                localStorage.removeItem("currentRoom");
            }
        }
    }, [currentRoom, hydrated]);

    if (!hydrated) {
        return null;
    }

    return <RoomContext.Provider value={{ rooms, currentRoom, setCurrentRoom }}>{children}</RoomContext.Provider>;
};

export const useRoomContext = () => {
    const context = useContext(RoomContext);
    if (!context) {
        throw new Error("useRoomContext must be used within a RoomProvider");
    }
    return context;
};
