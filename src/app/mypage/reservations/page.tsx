"use client";

import { Pagination } from "@/components/elements/pagination/Pagination";
import { useCurrentUserInfo } from "@/contexts/CurrentUserInfoContext";
import { getUserReservations } from "@/features/entries/reservation/api";
import { UserReservation } from "@/features/entries/reservation/types";
import { ReservationCard } from "@/features/mypage/components/ReservationCard";
import { PeriodOption } from "@/features/mypage/types/periodOption";
import { TabKey } from "@/features/mypage/types/tabKey";
import { buildQueryString } from "@/utils/buildQueryString";
import { getIdToken } from "@/utils/getIdToken";
import { useEffect, useMemo, useState } from "react";

export default function MypageReservationsPage() {
    const { currentUserInfo } = useCurrentUserInfo();
    const [reservations, setReservations] = useState<UserReservation[] | null>(null);
    const [currentTab, setCurrentTab] = useState<TabKey>("confirmed");
    const [currentPeriod, setCurrentPeriod] = useState<PeriodOption>("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        const initialQueryParams = {
            fields: ["id", "storeId", "roomId", "status", "startTime", "endTime", "participantCount", "totalAmount", "paymentMethodCode", "storeName", "storePhone", "roomName", "roomImageUrl", "prefectureName", "areaName"],
        };
        const qs = buildQueryString(initialQueryParams);

        if (currentUserInfo?.id && typeof currentUserInfo?.id === "string") {
            const fetchReservations = async () => {
                try {
                    const idToken = await getIdToken();
                    if (!idToken) return;
                    const data: UserReservation[] = await getUserReservations(currentUserInfo.id, qs, idToken);

                    setReservations(data);
                } catch (error) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                } finally {
                    setIsLoading(false);
                }
            };

            fetchReservations();
        }
    }, [currentUserInfo]);

    const handleChangeTab = (e: React.MouseEvent<HTMLButtonElement>) => {
        setCurrentTab(e.currentTarget.value as TabKey);
    };

    const handleChangePeriod = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCurrentPeriod(e.currentTarget.value as PeriodOption);
    };

    const periodFilteredReservations = useMemo(() => {
        if (!reservations) return;

        console.log("currentPeriod確認", currentPeriod);

        if (currentPeriod === "all") {
            return reservations;
        }

        const now = new Date();
        const lookbackPeriod = new Date(now);

        switch (currentPeriod) {
            case "1m":
                lookbackPeriod.setMonth(lookbackPeriod.getMonth() - 1);
                break;
            case "3m":
                lookbackPeriod.setMonth(lookbackPeriod.getMonth() - 3);
                break;
            case "6m":
                lookbackPeriod.setMonth(lookbackPeriod.getMonth() - 6);
                break;
            case "1y":
                lookbackPeriod.setMonth(lookbackPeriod.getMonth() - 12);
                break;
        }

        return reservations.filter((reservation) => {
            const created = new Date(reservation.startTime);
            return created >= lookbackPeriod;
        });
    }, [currentPeriod, reservations]);

    const statusFilterdRervations = useMemo(() => {
        if (!periodFilteredReservations) return;
        return periodFilteredReservations.filter((reservation) => reservation.status === currentTab);
    }, [currentTab, periodFilteredReservations]);

    const paginated = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        if (!statusFilterdRervations) return;

        return statusFilterdRervations.slice(start, start + itemsPerPage);
    }, [statusFilterdRervations, currentPage]);

    if (isLoading) {
        return <p>予約データ取得中...</p>;
    }

    return (
        <>
            <h1 className="text-lg font-semibold text-center lg:text-2xl">
                <span>
                    {currentUserInfo?.lastName}
                    {currentUserInfo?.firstName}
                </span>
                <span>さんの予約情報</span>
            </h1>
            <div className="mt-6">
                <div className="flex justify-end items-center gap-x-2.5 mt-1 text-darkGray2 text-sm font-light">
                    <div className="text-darkGray2 text-sm font-light">表示期間：</div>
                    <div className="relative w-fit h-fit text-darkGray2 text-sm font-light before:content-[''] before:absolute before:top-1/2 before:right-[2px] before:-translate-y-1/2 before:z-10 before:w-0 before:h-0 before:border-solid before:border-t-[7px] before:border-r-[5.5px] before:border-b-0 before:border-l-[5.5px] before:border-t-black before:border-r-transparent before:border-b-transparent before:border-l-transparent">
                        <select name="" id="" onChange={handleChangePeriod} className="pt-1 pr-[19px] pb-1 pl-1 border-none appearance-none bg-transparent">
                            <option value="all">全ての期間</option>
                            <option value="1m">1ヶ月間</option>
                            <option value="3m">3ヶ月間</option>
                            <option value="6m">6ヶ月間</option>
                            <option value="1y">1年間</option>
                        </select>
                    </div>
                </div>
                <div className="mt-4">
                    <div className="flex">
                        <button type="button" value="confirmed" onClick={handleChangeTab} className={`w-1/3 p-2 text-sm border border-accent text-accent transition-colors duration-300 ease rounded-l-[4px] hover:bg-accent hover:text-white lg:p-[13px] lg:text-base ${currentTab === "confirmed" ? "bg-accent text-white pointer-events-none" : ""}`}>
                            予約中
                        </button>
                        <button type="button" value="completed" onClick={handleChangeTab} className={`w-1/3 p-2 text-sm border border-accent text-accent transition-colors duration-300 ease hover:bg-accent hover:text-white lg:p-[13px] lg:text-base ${currentTab === "completed" ? "bg-accent text-white pointer-events-none" : ""}`}>
                            利用済み
                        </button>
                        <button type="button" value="cancelled" onClick={handleChangeTab} className={`w-1/3 p-2 text-sm border border-accent text-accent transition-colors duration-300 ease rounded-r-[4px] hover:bg-accent hover:text-white lg:p-[13px] lg:text-base ${currentTab === "cancelled" ? "bg-accent text-white pointer-events-none" : ""}`}>
                            キャンセル済み
                        </button>
                    </div>

                    {paginated && paginated.length > 0 ? (
                        <ul className="flex flex-col gap-y-6 mt-4 lg:gap-y-8">
                            {paginated?.map((reservation) => (
                                <li key={reservation.id}>
                                    <ReservationCard
                                        reservationId={reservation.id}
                                        roomImageUrl={reservation.roomImageUrl}
                                        storeId={reservation.storeId}
                                        startTime={reservation.startTime}
                                        endTime={reservation.endTime}
                                        participantCount={reservation.participantCount}
                                        totalAmount={reservation.totalAmount}
                                        paymentMethodCode={reservation.paymentMethodCode}
                                        storeName={reservation.storeName}
                                        storePhone={reservation.storePhone}
                                        roomName={reservation.roomName}
                                        prefectureName={reservation.prefectureName}
                                        areaName={reservation.areaName}
                                    />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-6 font-base font-bold text-center lg:mt-8 lg:font-xl">表示可能な予約がありません</p>
                    )}

                    {statusFilterdRervations ? <Pagination totalItems={statusFilterdRervations.length} itemsPerPage={itemsPerPage} currentPage={currentPage} onPageChange={setCurrentPage} className="mt-8" /> : <></>}
                </div>
            </div>
        </>
    );
}
