"use client";

import { useCurrentUserInfo } from "@/contexts/CurrentUserInfoContext";
import { ReservedInfo } from "@/features/entries/reservation/types";
import { ReservationCard } from "@/features/mypage/components/ReservationCard";
import { buildQueryString } from "@/utils/buildQueryString";
import { useEffect, useState } from "react";

export default function MypageReservations() {
    const { currentUserInfo } = useCurrentUserInfo();
    const [reservations, setReservations] = useState<ReservedInfo[] | null>(null);
    const [currentTab, setCurrentTab] = useState<string>("confirmed");

    useEffect(() => {
        const initialQueryParams = {
            fields: ["id", "name", "imageUrl1", "operatingHourStart", "operatingHourEnd", "fllorArea", "availableStartMinute", "amount"],
        };
        const qs = buildQueryString(initialQueryParams);

        if (currentUserInfo?.id && typeof currentUserInfo?.id === "string") {
            const fetchReservations = async () => {
                try {
                    // ユーザーに紐付く予約情報取得に変更
                    // const data: ReservedInfo[] = await getReservations(roomId, qs);
                    // console.log("fetchした予約済データの中身", data);
                    // setReservations(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };

            fetchReservations();
        }
    }, [currentUserInfo]);

    const handleChangeTab = (e: React.MouseEvent<HTMLButtonElement>) => {
        setCurrentTab(e.currentTarget.value);
    };

    useEffect(() => {
        console.log("currentTab is:", currentTab);
    }, [currentTab]);

    return (
        <>
            <h1 className="text-lg font-semibold text-center lg:text-2xl">
                <span>
                    {currentUserInfo?.firstName} {currentUserInfo?.firstName}
                </span>
                <span>さんの予約情報</span>
            </h1>
            <div className="mt-6">
                <div className="flex justify-end items-center gap-x-2.5 mt-1 text-darkGray2 text-sm font-light">
                    <div className="text-darkGray2 text-sm font-light">表示期間：</div>
                    <div className="relative w-fit h-fit text-darkGray2 text-sm font-light before:content-[''] before:absolute before:top-1/2 before:right-[2px] before:-translate-y-1/2 before:z-10 before:w-0 before:h-0 before:border-solid before:border-t-[7px] before:border-r-[5.5px] before:border-b-0 before:border-l-[5.5px] before:border-t-black before:border-r-transparent before:border-b-transparent before:border-l-transparent">
                        <select name="" id="" className="pt-1 pr-[19px] pb-1 pl-1 border-none appearance-none bg-transparent">
                            <option value="all">全ての期間</option>
                            <option value="asc">日付が新しい順</option>
                            <option value="desc">日付が古い順</option>
                        </select>
                    </div>
                </div>
                <div className="mt-4">
                    <div className="flex">
                        <button type="button" value={"confirmed"} onClick={handleChangeTab} className={`w-1/3 p-2 text-sm border border-accent text-accent transition-colors duration-300 ease rounded-l-[4px] hover:bg-accent hover:text-white lg:p-[13px] lg:text-base ${currentTab === "confirmed" ? "bg-accent text-white pointer-events-none" : ""}`}>
                            予約中
                        </button>
                        <button type="button" value={"completed"} onClick={handleChangeTab} className={`w-1/3 p-2 text-sm border border-accent text-accent transition-colors duration-300 ease hover:bg-accent hover:text-white lg:p-[13px] lg:text-base ${currentTab === "completed" ? "bg-accent text-white pointer-events-none" : ""}`}>
                            利用済み
                        </button>
                        <button type="button" value={"cancelled"} onClick={handleChangeTab} className={`w-1/3 p-2 text-sm border border-accent text-accent transition-colors duration-300 ease rounded-r-[4px] hover:bg-accent hover:text-white lg:p-[13px] lg:text-base ${currentTab === "cancelled" ? "bg-accent text-white pointer-events-none" : ""}`}>
                            キャンセル済み
                        </button>
                    </div>

                    <ul className="flex flex-col mt-4">
                        {reservations?.map((reservation) => (
                            <>
                                <li>
                                    <ReservationCard reservationId={""} imageUrl={""} area={""} reservationDate={""} storeName={""} storePhoneNumber={""} roomName={""} participantCount={0} totalAmount={0} paymentMethod={""} />
                                </li>
                            </>
                        ))}
                    </ul>
                    <div className="mt-6">
                        <div className="text-black text-[13px] font-light leading-normal">3件中 3件を表示</div>
                    </div>
                </div>
            </div>
        </>
    );
}
