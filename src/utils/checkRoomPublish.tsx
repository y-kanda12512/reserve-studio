"use client";

import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { RoomDetail, RoomReservationInfo } from "@/features/entries/room/types";
import { useEffect } from "react";

type Props = {
    currentRoom: RoomReservationInfo | RoomDetail;
};

export const CheckRoomPublish = ({ currentRoom }: Props) => {
    const router = useRouter();

    useEffect(() => {
        if (!currentRoom?.isPublished) {
            toast.error("この部屋は非公開です。");
            router.replace("/mypage/reservations");
        }
    }, [currentRoom?.isPublished, router]);

    return null;
};
