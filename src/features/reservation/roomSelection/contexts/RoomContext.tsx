"use client";

import { createContext, Dispatch, SetStateAction, useContext, useState } from "react";
import { RoomReservationInfo } from "@/features/entries/room/types";

type RoomContextType = {
    rooms: RoomReservationInfo[] | null;
    currentRoom: RoomReservationInfo | null;
    setCurrentRoom: Dispatch<SetStateAction<RoomReservationInfo | null>>;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children, rooms }: { children: React.ReactNode; rooms: RoomReservationInfo[] }) => {
    const [currentRoom, setCurrentRoom] = useState<RoomReservationInfo | null>(null);
    return <RoomContext.Provider value={{ rooms, currentRoom, setCurrentRoom }}>{children}</RoomContext.Provider>;
};

export const useRoomContext = () => {
    const context = useContext(RoomContext);
    if (!context) {
        throw new Error("useRoomContext must be used within a RoomProvider");
    }
    return context;
};
