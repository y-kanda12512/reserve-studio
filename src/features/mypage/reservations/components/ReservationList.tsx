"use client";

import { Pagination } from "@/components/elements/pagination/Pagination";
import { TabButton } from "@/components/elements/tabs/TabButton";
import { Tabs } from "@/components/elements/tabs/Tabs";
import { UserReservation } from "@/features/entries/reservation/types";
import { ReservationCard } from "@/features/mypage/reservations/components/ReservationCard";
import { PeriodOption } from "@/features/mypage/reservations/types/periodOption";
import { TabKey } from "@/features/mypage/reservations/types/tabKey";
import { useEffect, useMemo, useState } from "react";

type Props = {
    reservations: UserReservation[];
};

const periodList = [
    { value: "all", text: "全ての期間" },
    { value: "1m", text: "1ヶ月間" },
    { value: "3m", text: "3ヶ月間" },
    { value: "6m", text: "6ヶ月間" },
    { value: "12", text: "1年間" },
];

const reservationStatusLabels = {
    confirmed: "予約中",
    completed: "利用済み",
    cancelled: "キャンセル済み",
};

export default function ReservationList({ reservations }: Props) {
    const [currentTab, setCurrentTab] = useState<TabKey>("confirmed");
    const [currentPeriod, setCurrentPeriod] = useState<PeriodOption>("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    function getStatusLabel(labels: Record<TabKey, string>, key: TabKey): string {
        return labels[key] || "";
    }

    const handleChangeTab = (e: React.MouseEvent<HTMLButtonElement>) => {
        setCurrentTab(e.currentTarget.value as TabKey);
    };

    const handleChangePeriod = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCurrentPeriod(e.currentTarget.value as PeriodOption);
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [currentPeriod, currentTab]);

    const periodFilteredReservations = useMemo(() => {
        if (!reservations) return;
        if (currentPeriod === "all") return reservations;

        const months = parseInt(currentPeriod, 10);
        const now = new Date();
        const pastLimit = new Date(now);
        const futureLimit = new Date(now);
        pastLimit.setMonth(pastLimit.getMonth() - months);
        futureLimit.setMonth(futureLimit.getMonth() + months);

        return reservations.filter((r) => {
            const start = new Date(r.startTime);

            switch (currentTab) {
                case "confirmed":
                    return start >= now && start < futureLimit;

                case "completed":
                    return start >= pastLimit && start < now;

                case "cancelled":
                    return start >= pastLimit && start < futureLimit;

                default:
                    return true;
            }
        });
    }, [reservations, currentPeriod, currentTab]);

    const statusFilterdRervations = useMemo(() => {
        if (!periodFilteredReservations) return;
        return periodFilteredReservations.filter((reservation) => reservation.status === currentTab);
    }, [currentTab, periodFilteredReservations]);

    const sortedReservations = useMemo(() => {
        if (!statusFilterdRervations) return;
        return [...statusFilterdRervations].sort((a, b) => {
            return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
        });
    }, [statusFilterdRervations]);

    const paginated = useMemo(() => {
        if (!sortedReservations) return;
        const start = (currentPage - 1) * itemsPerPage;

        return sortedReservations.slice(start, start + itemsPerPage);
    }, [sortedReservations, currentPage]);

    return (
        <>
            <div className="flex justify-end items-center gap-x-2.5 mt-1 text-darkGray2 text-sm font-light">
                <div className="text-darkGray2 text-sm font-light">表示期間：</div>
                <div className="relative w-fit h-fit text-darkGray2 text-sm font-light before:content-[''] before:absolute before:top-1/2 before:right-[2px] before:-translate-y-1/2 before:z-10 before:w-0 before:h-0 before:border-solid before:border-t-[7px] before:border-r-[5.5px] before:border-b-0 before:border-l-[5.5px] before:border-t-black before:border-r-transparent before:border-b-transparent before:border-l-transparent">
                    <select onChange={handleChangePeriod} className="pt-1 pr-[19px] pb-1 pl-1 border-none appearance-none bg-transparent">
                        {periodList.map((period) => {
                            return (
                                <option key={period.value} value={period.value}>
                                    {period.text}
                                </option>
                            );
                        })}
                    </select>
                </div>
            </div>
            <div className="mt-4">
                <Tabs>
                    <TabButton value="confirmed" onClick={handleChangeTab} isActive={currentTab === "confirmed"} position="first">
                        {reservationStatusLabels.confirmed}
                    </TabButton>
                    <TabButton value="completed" onClick={handleChangeTab} isActive={currentTab === "completed"} position="middle">
                        {reservationStatusLabels.completed}
                    </TabButton>
                    <TabButton value="cancelled" onClick={handleChangeTab} isActive={currentTab === "cancelled"} position="last">
                        {reservationStatusLabels.cancelled}
                    </TabButton>
                </Tabs>

                {paginated && paginated.length > 0 ? (
                    <ul className="flex flex-col gap-y-6 mt-4 lg:gap-y-8">
                        {paginated?.map((reservation) => (
                            <li key={reservation.id}>
                                <ReservationCard
                                    reservationId={reservation.id}
                                    reservationNumber={reservation.reservationNumber}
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
                                    isInactive={reservation.status !== "confirmed" ? true : false}
                                />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="mt-6 font-base font-semibold font-bold text-center lg:mt-8 lg:font-xl">現在{getStatusLabel(reservationStatusLabels, currentTab)}のスタジオはありません</p>
                )}

                {statusFilterdRervations && statusFilterdRervations.length > 0 && <Pagination totalItems={statusFilterdRervations.length} itemsPerPage={itemsPerPage} currentPage={currentPage} onPageChange={setCurrentPage} className="mt-8" />}
            </div>
        </>
    );
}
