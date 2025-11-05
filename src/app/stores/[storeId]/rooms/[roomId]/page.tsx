import { getRoomDetail } from "@/features/entries/room/api";
import { getStoreDetail } from "@/features/entries/store/api";
import { CheckRoomPublish } from "@/features/reservation/selectedRoom/utils/checkRoomPublish";
import { RoomForm } from "@/features/room/components/RoomForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;
    const currentStore = await getStoreDetail(storeId);
    const currentRoom = await getRoomDetail(roomId);

    return Meta({
        title: `部屋詳細 ${currentStore.name} ${currentRoom.name}`,
        description: `部屋詳細 ${currentStore.name} ${currentRoom.name} | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。`,
        url: `/stores/${storeId}/rooms/${roomId}`,
    });
};

export default async function RoomPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const currentStore = await getStoreDetail(storeId);
    const currentRoom = await getRoomDetail(roomId);

    return (
        <>
            <CheckRoomPublish currentRoom={currentRoom} />
            <RoomForm currentStore={currentStore} currentRoom={currentRoom} />
        </>
    );
}
