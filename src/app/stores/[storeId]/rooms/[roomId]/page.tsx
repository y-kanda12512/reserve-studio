import { getRoom } from "@/features/entries/room/api";
import { getStore } from "@/features/entries/store/api";
import { RoomForm } from "@/features/room/components/RoomForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";

const storeQueryString = buildQueryString({
    fields: [
        "id",
        "companyId",
        "name",
        "catchText",
        "description",
        "notes",
        "postalCode",
        "prefectureCode",
        "prefectureName",
        "city",
        "addressLine1",
        "addressLine2",
        "phone",
        "slug",
        "themeColorCode",
        "headerImageUrl",
        "thumbnailImageUrl",
        "accessCar",
        "accessTrain",
        "accessBus",
        "accessOther",
        "snsUrlX",
        "snsUrlInstagram",
        "snsUrlTiktok",
        "hasParking",
        "isPublished",
        "createdAt",
        "updatedAt",
        "rooms",
        "businessHours",
        "groupedBusinessHours",
        "closedDays",
    ],
});

const roomQueryString = buildQueryString({
    fields: ["id", "storeId", "name", "floorArea", "imageUrl1", "imageUrl2", "imageUrl3", "imageUrl4", "catchText", "description", "notes", "availableStartMinute", "maxCapacity", "availableIndividualPractice", "availableMorningPack", "availableDayPack", "availableNightPack", "availableLockout", "operatingHours", "baseHourlyRate", "isPublished", "createdAt", "updatedAt"],
});

export const generateMetadata = async ({ params }: { params: Promise<{ storeId: string; roomId: string }> }): Promise<Metadata> => {
    const { storeId, roomId } = await params;
    const currentStore = await getStore(storeId, storeQueryString);
    const currentRoom = await getRoom(roomId, roomQueryString);

    return Meta({
        title: `部屋詳細 ${currentStore.name} ${currentRoom.name}`,
        description: `部屋詳細 ${currentStore.name} ${currentRoom.name} | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。`,
        url: `/stores/${storeId}/rooms/${roomId}`,
    });
};

export default async function RoomPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const currentStore = await getStore(storeId, storeQueryString);
    const currentRoom = await getRoom(roomId, roomQueryString);

    return (
        <div className="text-darkGray1 text-sm">
            <RoomForm currentStore={currentStore} currentRoom={currentRoom} />
        </div>
    );
}
