import { useEffect, useState } from "react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useRoomContext } from "../../roomSelection/contexts/RoomContext";
import { useReservationContext } from "../contexts/ReservationContext";

type Props = {
    isWeb: boolean;
};

export const RoomsSlider = ({ isWeb }: Props) => {
    const { rooms, currentRoom, setCurrentRoom } = useRoomContext();
    const [roomId, setRoomId] = useState<string>("");
    const { setReservationData } = useReservationContext();
    const ringColor = isWeb ? "ring-accent" : "ring-line";

    const selectRoomButton = (roomId: string) => {
        setRoomId(roomId);
        setReservationData({ startTime: "", startTimeOnly: "", endTime: "", endTimeOnly: "", participantCount: 1, rentalAmount: 0, packName: null, packId: null, regularAmount: 0 });
    };

    useEffect(() => {
        if (!rooms) return;
        const found = rooms.find((room) => room.id === roomId);

        setCurrentRoom(found ?? null);
    }, [rooms, roomId]);

    useEffect(() => {
        if (!rooms) return;
        setCurrentRoom(rooms[0]);
    }, [rooms]);

    return (
        <>
            {rooms?.length ? (
                <Swiper
                    modules={[Navigation]}
                    navigation
                    slidesPerView={1}
                    breakpoints={
                        isWeb
                            ? {
                                  0: { slidesPerView: 1 },
                                  480: {
                                      slidesPerView: 2,
                                      spaceBetween: 20,
                                  },
                                  1024: {
                                      slidesPerView: 4,
                                      spaceBetween: 14,
                                  },
                              }
                            : undefined
                    }
                    onSlideChange={(swiper) => {
                        setRoomId(rooms[swiper.activeIndex].id);
                    }}
                    className={`${isWeb ? "web" : "line"} mb-4 lg:mb-8`}
                >
                    {rooms
                        ?.filter((room) => room.isPublished)
                        .map((room, index) => (
                            <SwiperSlide key={room.id}>
                                <button type="button" className={"w-full h-full py-20 rounded-[12px] overflow-hidden bg-no-repeat bg-center bg-cover relative" + (currentRoom?.id == room.id ? ` ring-[7px] ring-inset ${ringColor} ` : "")} style={{ backgroundImage: `url(${room.imageUrl1})` }} onClick={() => selectRoomButton(room.id)}>
                                    <p className="flex flex-wrap items-center justify-center gap-x-3 w-full absolute top-1/2 left-0 transform -translate-y-1/2 text-center bg-[rgba(29,29,29,0.6)] text-white">
                                        <span className="block text-center text-[22px] font-bold lg:text-[24px]">{index + 1}st</span>
                                    </p>
                                </button>
                            </SwiperSlide>
                        ))}
                </Swiper>
            ) : (
                <p className="text-center mt-4 lg:mt-8">現在公開中の店舗はありません</p>
            )}
        </>
    );
};
