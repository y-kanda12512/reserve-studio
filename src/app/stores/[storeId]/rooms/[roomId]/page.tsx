import { getRoom } from "@/features/entries/room/api";
import { getStore } from "@/features/entries/store/api";
import { RoomForm } from "@/features/room/components/RoomForm";
import { buildQueryString } from "@/utils/buildQueryString";

const storeQueryString = buildQueryString(
    {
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
            "businessHourStart",
            "businessHourEnd",
            "isPublished",
            "createdAt",
            "updatedAt",
            "rooms",
        ],
    }
);

const roomQueryString = buildQueryString(
    {
        fields: [
            "id",
            "storeId",
            "name",
            "floorArea",
            "imageUrl1",
            "imageUrl2",
            "imageUrl3",
            "imageUrl4",
            "catchText",
            "description",
            "notes",
            "availableStartMinute",
            "maxCapacity",
            "availableIndividualPractice",
            "availableMorningPack",
            "availableDayPack",
            "availableNightPack",
            "availableLockout",
            "operatingHourStart",
            "operatingHourEnd",
            "baseHourlyRate",
            "isPublished",
            "createdAt",
            "updatedAt",
        ],
    }
);

export default async function RoomPage({ params }: { params: Promise<{ storeId: string; roomId: string }> }) {
    const { storeId, roomId } = await params;
    const currentStore = await getStore(storeId, storeQueryString);
    const currentRoom = await getRoom(roomId, roomQueryString);

    return (
        <div className="text-darkGray1 text-sm">
            <RoomForm currentStore={currentStore} currentRoom={currentRoom} />
        </div>
    );
};
