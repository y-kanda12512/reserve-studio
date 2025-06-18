"use client";

import { StoreDetail } from "@/features/entries/store/types";

export const StoreForm = ({ currentStore }: { currentStore: StoreDetail }) => {

    if (!currentStore) {
        return <p>Loading...</p>;
    };

    const { rooms } = currentStore;
    const address = encodeURIComponent(`${currentStore.prefectureName}${currentStore.city}${currentStore.addressLine1}`);
    const fullAddress = `${currentStore.prefectureName}${currentStore.city}${currentStore.addressLine1}${currentStore.addressLine2}`;
    const noImage = "/common/noImage.png";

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
            <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:gap-5">
                <div className="w-full lg:w-2/3">
                    <div className="rounded-md overflow-hidden">
                        <img
                            src={currentStore.thumbnailImageUrl || noImage}
                            alt="店舗シングルページ"
                            className="w-full block object-cover"
                        />
                    </div>
                    <p className="mt-3.5 text-sm font-light leading-relaxed lg:mt-6 lg:text-base">{currentStore.description}</p>
                    {rooms && rooms.length > 0 && (
                        <div className="block mt-6 lg:mt-0 lg:w-1/3 lg:hidden">
                            <h2 className="text-lg font-bold pb-2 border-b border-gray-200">スタジオ選択</h2>
                            <div className="mt-3.5 grid grid-cols-2 gap-2">
                                {rooms.map((room) => (
                                    <a
                                        key={room.id}
                                        href={`/stores/${currentStore.id}/rooms/${room.id}`}
                                        className="relative rounded-lg overflow-hidden w-full h-[98px]"
                                    >
                                        <img
                                            src={room.imageUrl1 || noImage}
                                            alt={room.name}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center gap-1 p-2 text-white text-center">
                                            <span className="block font-bold text-base">{room.name}</span>
                                            <span className="block text-xs">（{room.floorArea}帖）</span>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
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
                {rooms && rooms.length > 0 && (
                    <div className="hidden mt-6 lg:mt-0 lg:w-1/3 lg:block">
                        <h2 className="text-lg font-bold pb-2 border-b border-gray-200">スタジオ選択</h2>
                        <div className="mt-3.5 grid grid-cols-2 gap-2">
                            {rooms.map((room) => (
                                <a
                                    key={room.id}
                                    href={`/stores/${currentStore.id}/rooms/${room.id}`}
                                    className="relative rounded-lg overflow-hidden w-full h-[98px]"
                                >
                                    <img
                                        src={room.imageUrl1 || noImage}
                                        alt={room.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center gap-1 p-2 text-white text-center">
                                        <span className="block font-bold text-base">{room.name}</span>
                                        <span className="block text-xs">（{room.floorArea}帖）</span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
