"use client";

import React, { useCallback, useMemo, useState } from "react";
import CalendarHeader from "@/components/form/datePicker/CalendarHeader";
import dayjs, { Dayjs } from "dayjs";
import "dayjs/locale/ja";
import { Store } from "@/features/admin/stores/types/Store";
import { Room } from "@/features/store/rooms/type/Room";
import { ClosureInfo } from "@/features/admin/closure-periods/types/Store";
import { Reservation } from "@/features/store/reservation/type/Reservation";
import { getDayjsFromDecimal, getStrFromDecimal } from "@/utils/timeUtils";
import { LoadingCircle } from "@/components/elements/loading";
import { isDayIncluded, isTargetWithinAllClosures } from "@/utils/weekdays";
import { useGetStoreReservations } from "@/features/store/reservation/api/useGetStoreReservations";
import { useNotificationStore } from "@/utils/notifications";
import { useSearchParams } from "next/navigation";
import { TempReservation, useCreateTempReservation } from "@/features/store/reservation/api/useCreateTempReservation";
import { useLoading } from "@/utils/loading";
import { TempReservationModalNew } from "@/features/store/reservation/components/TempReservationModalNew";
import { ReservationCalendar } from "@/features/store/reservation/components/ReservationCalendar";
dayjs.locale("ja");

const reservationTypes = [
    { value: "standard", label: "通常料金", bgColor: "bg-cloud-blue" },
    { value: "morning", label: "モーニングパック", bgColor: "bg-cream-white" },
    { value: "day", label: "デイパック", bgColor: "bg-mint-white" },
    { value: "night", label: "ナイトパック", bgColor: "bg-lilac-white" },
    { value: "temporary", label: "仮予約中", bgColor: "bg-[#F6F6F6]" },
];

export type Step = 60 | 30 | 15;

type PendingRange = {
    roomId: string;
    startTime: Dayjs;
    endTime: Dayjs;
    selectedRoom: Room;
};

export default function ReservationCalendarContainer({
    store,
    rooms,
    allowEdit,
    closureData,
}: {
    //店舗情報
    store: Store;
    //部屋情報
    rooms: Room[];
    //アクセス権限(予約追加可能)
    allowEdit: boolean;
    //期間定休日情報
    closureData: ClosureInfo[];
}) {
    const { addNotification } = useNotificationStore();
    const { showBlockedLoading, hideBlockedLoading } = useLoading();
    const searchParams = useSearchParams();
    const tabParam = searchParams.get("date");
    const [currentDate, setCurrentDate] = useState(!tabParam ? dayjs() : dayjs(tabParam));
    const [pending, setPending] = useState<PendingRange | null>(null);
    const [isModalOpen, setModalOpen] = useState(false);
    //縦横切り替え
    const [viewMode, setViewMode] = useState<"vertical" | "horizontal">("vertical");
    const handleToggleView = useCallback(() => setViewMode((m) => (m === "vertical" ? "horizontal" : "vertical")), []);

    //予約・部屋設定から表のセルの分間隔を決める
    const reservationTimeUnit: Step = Math.min(
        ...rooms.map((r) => {
            const startIntervalMinutes = r.startIntervalMinutes === 0 ? 60 : r.startIntervalMinutes;
            const minReservminute = r.minReservationMinutes;
            const reservationUnitMinutes = r.reservationUnitMinutes;
            const m = Math.min(startIntervalMinutes ?? 15, minReservminute ?? 15, reservationUnitMinutes ?? 15);
            if (m === 45) {
                return 15;
            } else {
                return m;
            }
        })
    ) as Step;

    const {
        data: storeReservationsData,
        isLoading: isReservationLoading,
        error: reservationError,
    } = useGetStoreReservations({
        storeId: store.id,
        date: currentDate.format("YYYY-MM-DD"),
    });

    const finalizeError = useCallback(
        (title = "エラーが発生しました。再度お試しください。") => {
            hideBlockedLoading();
            addNotification({ type: "error", title });
        },
        [hideBlockedLoading, addNotification]
    );

    const handleSelectRange = useCallback((p: PendingRange) => {
        requestAnimationFrame(() => {
            setPending(p);
            setModalOpen(true);
        });
    }, []);

    const onModalSubmit = (tempReserv: Partial<TempReservation>) => {
        showBlockedLoading();
        fetchTempReservation({
            roomId: pending?.roomId ?? "",
            data: tempReserv,
        });
    };

    const { mutate: fetchTempReservation } = useCreateTempReservation({
        config: {
            onSuccess: () => {
                setModalOpen(false);
                window.scrollTo({
                    top: 0,
                    behavior: "auto",
                });
                hideBlockedLoading();
                addNotification({
                    type: "success",
                    title: "予約情報を登録しました。",
                });
            },

            /* eslint-disable @typescript-eslint/no-explicit-any */
            onError: (error: any) => {
                if (error?.response?.data.error === "Invalid reservation time") {
                    finalizeError(`仮予約に失敗しました：${error?.response?.data.details[0]}`);
                } else {
                    finalizeError();
                }
                setModalOpen(false);
            },
        },
    });

    const { isClosedDay, storeBusinessTimes, roomBusinessTimes } = useMemo(() => {
        const isCurrentDayClosed = isDayIncluded(currentDate, store.closedDaysArray) || isTargetWithinAllClosures(closureData, dayjs(currentDate));
        const isWeekend = isDayIncluded(currentDate, store.weekendDaysArray);
        const storeBT = isWeekend
            ? {
                  start: getStrFromDecimal(store.businessStartTimeWeekend),
                  end: getStrFromDecimal(store.businessEndTimeWeekend),
              }
            : {
                  start: getStrFromDecimal(store.businessStartTimeWeekday),
                  end: getStrFromDecimal(store.businessEndTimeWeekday),
              };

        const roomBT: Record<string, { start: dayjs.Dayjs; end: dayjs.Dayjs }> = {};
        for (const room of rooms) {
            const startTime = isWeekend ? room.availableStartTimeWeekend : room.availableStartTimeWeekday;
            const endTime = isWeekend ? room.availableEndTimeWeekend : room.availableEndTimeWeekday;
            roomBT[room.id] = {
                start: getDayjsFromDecimal(startTime >= 24 ? currentDate.add(1, "day") : currentDate, startTime),
                end: getDayjsFromDecimal(endTime >= 24 ? currentDate.add(1, "day") : currentDate, endTime),
            };
        }
        return {
            isClosedDay: isCurrentDayClosed,
            storeBusinessTimes: storeBT,
            roomBusinessTimes: roomBT,
        };
    }, [currentDate]);

    const reservsByRoom = useMemo(() => {
        const byRoom: Record<string, Reservation[]> = {};
        if (!isClosedDay && !!storeReservationsData) {
            for (const reserv of storeReservationsData.reservations) {
                if (reserv.isCancelled) continue;
                const bt = roomBusinessTimes[reserv.roomId];
                if (!bt) continue;
                const reservStart = dayjs(reserv.startTime);
                const reservEnd = dayjs(reserv.endTime);
                if (reservStart.isBefore(bt.start) || reservStart.isAfter(bt.end)) continue;
                if (reservEnd.isBefore(bt.start) || reservEnd.isAfter(bt.end)) continue;
                (byRoom[reserv.roomId] ||= []).push(reserv);
            }
        }
        return byRoom;
    }, [isClosedDay, storeReservationsData, roomBusinessTimes]);

    const showLoading = isReservationLoading || !reservsByRoom;
    if (reservationError) {
        finalizeError();
    }

    return (
        <>
            {isModalOpen && <TempReservationModalNew storeId={store.id} currentDate={currentDate} startTime={pending!.startTime} endTime={pending!.endTime} isModalOpen={isModalOpen} onCancel={() => setModalOpen(false)} onSubmit={onModalSubmit} selectedRoom={pending?.selectedRoom} />}

            <div className="flex flex-col items-center">
                <CalendarHeader
                    currentDate={currentDate}
                    handlePrev={() => setCurrentDate((prev) => prev.subtract(1, "day"))}
                    handleNext={() => setCurrentDate((prev) => prev.add(1, "day"))}
                    onChange={(value) => {
                        if (value !== null) setCurrentDate(value);
                    }}
                />

                <div className="flex gap-4 mt-4">
                    {reservationTypes.map((type) => (
                        <div key={type.value} className={`${type.bgColor} p-2 w-36 text-center text-sm`}>
                            {type.label}
                        </div>
                    ))}
                </div>

                {rooms.length < 1 ? (
                    <p className="pt-10 pb-8 text-center font-medium text-lg">スタジオが登録されていません</p>
                ) : showLoading ? (
                    <div className="py-20">
                        <LoadingCircle />
                    </div>
                ) : (
                    <ReservationCalendar allowEdit={allowEdit} currentDate={currentDate} rooms={rooms} isClosedDay={isClosedDay} reservationsByRoom={reservsByRoom} roomBusinessTimes={roomBusinessTimes} roomReservationUnit={reservationTimeUnit} onSelectRange={handleSelectRange} storeBusinessTimes={storeBusinessTimes} viewMode={viewMode} onToggleView={handleToggleView} />
                )}
            </div>
        </>
    );
}
