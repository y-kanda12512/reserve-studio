"use client";

import { Button } from "@/components/elements/button/Button";
import { RoomDetail } from "@/features/entries/room/types";
import { StoreDetail } from "@/features/entries/store/types";
import { PictureSlider } from "@/components/elements/form/PictureSlider";
import { useRouter } from "next/navigation";
import { useSubmitAreaObserver } from "@/hooks/useSubmitAreaObserver";

export const RoomForm = ({ currentStore, currentRoom }: { currentStore: StoreDetail, currentRoom: RoomDetail }) => {
    const router = useRouter();
    useSubmitAreaObserver();

    if ((!currentStore) || (!currentRoom)) {
        return <p>Loading...</p>;
    };

    const address = encodeURIComponent(`${currentStore.prefectureName}${currentStore.city}${currentStore.addressLine1}`);
    const fullAddress = `${currentStore.prefectureName}${currentStore.city}${currentStore.addressLine1}${currentStore.addressLine2}`;
    const noImage = "/common/noImage.png";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/reservation/${currentStore.id}/${currentRoom.id}/availability`);
    };

    return (
        <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-5">
            <div className="relative mt-6 py-6 border-y border-gray-200 lg:py-[14px]">
                <div className="flex flex-col lg:flex-row lg:items-center lg:gap-3.5">
                    <h1 className="text-base font-bold max-w-[300px] sm:max-w-[200px] lg:max-w-[400px]">{currentStore.name}</h1>
                </div>
                <p className="mt-2 text-sm leading-relaxed overflow-hidden line-clamp-1 lg:text-base">
                    {currentStore.catchText}
                </p>
            </div>
            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:gap-4">
                <div className="w-full lg:w-2/3">
                    <div className="rounded-md overflow-hidden">
                        <PictureSlider
                            name={currentRoom.name}
                            pictures={[
                                currentRoom.imageUrl1 || noImage,
                                currentRoom.imageUrl2 || noImage,
                                currentRoom.imageUrl3 || noImage,
                                currentRoom.imageUrl4 || noImage,
                            ]}
                        />
                    </div>
                    <p className="mt-3.5 text-sm font-light leading-relaxed lg:mt-6 lg:text-base">{currentStore.description}</p>
                    <section className="mt-9 lg:mt-12">
                        <h2 className="text-lg font-bold pb-2 border-b border-gray-200 lg:text-xl lg:pb-3.5">店舗情報</h2>
                        <ul className="mt-3.5 flex flex-col space-y-4">
                            <li className="flex gap-10">
                                <div className="w-16 flex-shrink-0 text-sm lg:text-base">店舗名</div>
                                <div className="text-sm lg:text-base font-bold text-accent">{currentStore.name}</div>
                            </li>
                            <li className="flex gap-10">
                                <div className="w-16 flex-shrink-0 text-sm lg:text-base">営業時間</div>
                                <div className="text-sm lg:text-base">{currentStore.businessHourStart}～{currentStore.businessHourEnd}</div>
                            </li>
                            <li className="flex gap-10">
                                <div className="w-16 flex-shrink-0 text-sm lg:text-base">所在地</div>
                                <div className="text-sm lg:text-base">{fullAddress}</div>
                            </li>
                            <li className="flex gap-10">
                                <div className="w-16 flex-shrink-0 text-sm lg:text-base">電話番号</div>
                                <div className="text-sm lg:text-base">{currentStore.phone}</div>
                            </li>
                        </ul>
                    </section>
                    <section className="mt-9 lg:mt-12">
                        <h2 className="text-lg font-bold pb-2 border-b border-gray-200 lg:text-xl lg:pb-[14px]">アクセス</h2>
                        <div className="mt-3.5 relative w-full aspect-[4/3] lg:aspect-[16/9]">
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                referrerPolicy="no-referrer-when-downgrade"
                                src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_API_KEY}&q=${address}`}
                                allowFullScreen
                                loading="lazy"
                            />
                        </div>
                    </section>
                    <section className="mt-9 lg:mt-12">
                        <h2 className="text-lg font-bold lg:text-lg">電車でのアクセス</h2>
                        <div className="mt-3.5 text-sm lg:text-base leading-relaxed">
                            <p>{currentStore.accessTrain}</p>
                        </div>
                    </section>
                    <section className="mt-9 lg:mt-12">
                        <h2 className="text-lg font-bold lg:text-lg">お車でのアクセス</h2>
                        <div className="mt-3.5 text-sm lg:text-base leading-relaxed">
                            <p>{currentStore.accessCar}</p>
                        </div>
                    </section>
                </div>
                <div className="submit-area fixed w-full p-4 border-t border-lightGray4 bg-white transition-all duration-300 ease-linear z-50 bottom-0 left-0 opacity-0 lg:opacity-1 lg:static lg:border-none lg:transition-none lg:p-0 lg:w-1/3">
                    <div className="flex lg:block">
                        <div className="w-full">
                            <div className="mt-2 flex items-center space-x-2">
                                <h2 className="text-base lg:text-md">部屋</h2>
                                <p className="text-base font-bold lg:text-lg">{currentRoom.name}</p>
                            </div>
                            <div className="mt-2 flex items-center space-x-2">
                                <h2 className="text-base lg:text-md">料金</h2>
                                <span className="text-base font-bold lg:text-lg">
                                    ￥{(currentRoom.baseHourlyRate).toLocaleString()}
                                </span>
                                <span className="text-sm lg:text-base">/時間</span>
                            </div>
                        </div>
                        <div className="w-full">
                            <div className="mt-2 flex justify-end lg:justify-center">
                                <Button onClick={handleSubmit} isAuthPage={true}>
                                    予約へ進む
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
