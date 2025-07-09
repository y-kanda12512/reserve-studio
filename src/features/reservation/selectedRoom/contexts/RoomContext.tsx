"use client";

import { createContext, useContext } from "react";
import { RoomReservationInfo } from "@/features/entries/room/types";

type RoomContextType = {
    currentRoom: RoomReservationInfo | null;
};

const RoomContext = createContext<RoomContextType | undefined>(undefined);

export const RoomProvider = ({ children, currentRoom }: { children: React.ReactNode; currentRoom: RoomReservationInfo | null }) => {
    return <RoomContext.Provider value={{ currentRoom }}>{children}</RoomContext.Provider>;
};

export const useRoomContext = () => {
    const context = useContext(RoomContext);
    if (!context) {
        throw new Error("useRoomContext must be used within a RoomProvider");
    }
    return context;
};
