"use client";

import Image from "next/image";
import React, { Dispatch, SetStateAction, useEffect, useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import interactionPlugin from "@fullcalendar/interaction";
import scrollGridPlugin from "@fullcalendar/scrollgrid";
import resourceTimeGridPlugin from "@fullcalendar/resource-timegrid";
import resourceTimelinePlugin from "@fullcalendar/resource-timeline";
import { DateSelectArg, DateSpanApi, EventContentArg, EventInput } from "@fullcalendar/core";
import dayjs, { Dayjs } from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import "dayjs/locale/ja";
import { getWeekdayKeyFromYmd } from "@/utils/dateUtils";
import { useRoomContext } from "@/features/reservation/roomSelection/contexts/RoomContext";
import { convertDecimalHourToDate } from "../../utils/timeZoneFunctions";
import { getReservationUnavailableTimes } from "@/features/entries/reservation/api";
import { ReservationUnavailableTime } from "@/features/entries/reservation/types";
import { useStoreContext } from "../../contexts/StoreContext";
import { BusinessHours } from "@/features/entries/store/types";

dayjs.extend(isBetween);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);
dayjs.locale("ja");

type RoomReservationInfo = { id: string; name: string };

type PendingRange = {
    roomId: string;
    startTime: Dayjs;
    endTime: Dayjs;
    selectedRoom: RoomReservationInfo;
};

type ReservationsByRoom = Record<string, ReservationUnavailableTime[]>;

type SlotStatus = "available" | "unavailable" | "outside";

type Props = {
    selectedDate: string;
    setSelectedDate: Dispatch<SetStateAction<string>>;
};

export const ReservationDayCalendar = ({ selectedDate, setSelectedDate }: Props) => {
    const { currentStore } = useStoreContext();
    const { rooms } = useRoomContext();
    const storeBusinessTimes = { start: "06:00:00", end: "35:00:00" };
    const reservationUnitMinutes = 15;
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const labelBaseDayRef = useRef<number | null>(null);
    const [reservationsByRoom, setReservationsByRoom] = useState<ReservationsByRoom>({});
    const calRef = useRef<FullCalendar | null>(null);
    const todayYmd = dayjs().format("YYYY-MM-DD");
    const isToday = selectedDate === todayYmd;
    const weekdayKey = getWeekdayKeyFromYmd(selectedDate);

    const { slotMinTime, slotMaxTime } = useMemo(() => {
        const found = currentStore.businessHours.find((d): d is BusinessHours & { dayType: string } => d.dayType === weekdayKey);
        if (!found) throw new Error(`currentStore.businessHours に dayType=${weekdayKey} がありません`);

        const { businessStartDate, businessEndDate } = convertDecimalHourToDate(found.startTime, found.endTime, selectedDate);

        const base = dayjs(selectedDate).startOf("day");

        const toSlotTime = (dt: Date) => {
            const minutes = dayjs(dt).diff(base, "minute");
            const h = Math.floor(minutes / 60);
            const m = minutes % 60;
            return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
        };

        return {
            slotMinTime: toSlotTime(businessStartDate),
            slotMaxTime: toSlotTime(businessEndDate),
        };
    }, [currentStore.businessHours, weekdayKey, selectedDate]);

    const scheduleMicrotask = (fn: () => void) => {
        if (typeof queueMicrotask === "function") queueMicrotask(fn);
        else Promise.resolve().then(fn);
    };

    const hasOverlapReservation = (roomId: string, start: Dayjs, end: Dayjs) => {
        const list = reservationsByRoom[roomId] ?? [];
        return list.some((r) => {
            const rs = dayjs(r.startTime);
            const re = dayjs(r.endTime);
            return rs.isBefore(end) && re.isAfter(start);
        });
    };

    // ===== 15/30分ごとの ◯/× イベント（通常イベントとして描画＝ズレない） =====
    const slotMarkEvents: EventInput[] = useMemo(() => {
        const events: EventInput[] = [];

        const storeStart = dayjs(`${selectedDate}T${storeBusinessTimes.start}`);
        const storeEnd = dayjs(`${selectedDate}T${storeBusinessTimes.end}`);

        rooms.forEach((room) => {
            const now = new Date();
            const releaseDateTime = new Date(room?.reservationReleaseDateTime);
            const releaseDateYmd = dayjs(releaseDateTime).format("YYYY-MM-DD");
            const currentRoomDayKey = room.operatingHours[getWeekdayKeyFromYmd(selectedDate)];
            const roomBusinessHours = convertDecimalHourToDate(currentRoomDayKey.startTime, currentRoomDayKey.endTime, selectedDate);
            const isClosedDay = room.operatingHours[getWeekdayKeyFromYmd(selectedDate)].isClosed;
            const isUnReleaseDate = releaseDateYmd <= selectedDate && now < releaseDateTime;

            for (let t = storeStart.clone(); t.isBefore(storeEnd); t = t.add(reservationUnitMinutes, "minute")) {
                const start = t;
                const end = t.add(reservationUnitMinutes, "minute");

                let status: SlotStatus = "outside";

                if (!isClosedDay && !isUnReleaseDate) {
                    const withinRoomHours = start.isSameOrAfter(roomBusinessHours.businessStartDate) && end.isSameOrBefore(roomBusinessHours.businessEndDate);

                    if (withinRoomHours) {
                        status = hasOverlapReservation(room.id, start, end) ? "unavailable" : "available";
                    }
                }

                events.push({
                    id: `mark-${room.id}-${start.format("YYYYMMDDHHmm")}`,
                    resourceId: room.id,
                    start: start.toDate(),
                    end: end.toDate(),
                    editable: false,
                    classNames: ["fc-slot-mark", status === "available" ? "is-ok" : status === "unavailable" ? "is-ng" : "is-out"],
                    extendedProps: { kind: "slotMark", status, order: 1 },
                });
            }
        });

        return events;
    }, [rooms, selectedDate, storeBusinessTimes, reservationUnitMinutes, reservationsByRoom]);

    const checkIsValid = (info: DateSpanApi) => {
        const roomId = info.resource?.id as string | undefined;
        if (!roomId) return false;

        const room = rooms.find((r) => r.id === roomId);
        if (!room) return false;

        const dayKey = getWeekdayKeyFromYmd(selectedDate);
        const oh = room.operatingHours?.[dayKey];
        if (!oh || oh.isClosed) return false;

        const selectedHours = convertDecimalHourToDate(oh.startTime, oh.endTime, selectedDate);

        const s = dayjs(info.start);
        const e = dayjs(info.end);

        const within = s.isSameOrAfter(selectedHours.businessStartDate) && e.isSameOrBefore(selectedHours.businessEndDate);
        if (!within) return false;

        if (hasOverlapReservation(roomId, s, e)) return false;

        return true;
    };

    const onSelectRange = (range: PendingRange) => {
        alert(`選択: ${range.selectedRoom.name}\n` + `${range.startTime.format("YYYY/MM/DD(ddd) HH:mm")} - ${range.endTime.format("YYYY/MM/DD(ddd) HH:mm")}`);
    };

    const handleSelect = (info: DateSelectArg) => {
        const s = dayjs(info.start);
        const e = dayjs(info.end);
        if (!info.resource) return;

        const room = rooms.find((r) => r.id === info.resource!.id);
        if (!room) return;

        onSelectRange({
            roomId: info.resource.id,
            startTime: s,
            endTime: e,
            selectedRoom: room,
        });
    };

    useEffect(() => {
        labelBaseDayRef.current = null;
    }, [selectedDate, storeBusinessTimes.start, storeBusinessTimes.end]);

    useEffect(() => {
        const api = calRef.current?.getApi();
        if (!api || !selectedDate) return;

        const shownYmd = dayjs(api.getDate()).format("YYYY-MM-DD");
        if (shownYmd === selectedDate) return;

        scheduleMicrotask(() => api.gotoDate(selectedDate));
    }, [selectedDate]);

    useEffect(() => {
        if (!rooms?.length) return;

        let cancelled = false;

        (async () => {
            try {
                const results = await Promise.all(
                    rooms.map(async (room) => {
                        const items = await getReservationUnavailableTimes(room.id, selectedDate);
                        return [room.id, items] as const;
                    })
                );

                if (cancelled) return;

                const map: ReservationsByRoom = {};
                for (const [roomId, items] of results) map[roomId] = items;
                setReservationsByRoom(map);
            } catch (e) {
                if (!cancelled) console.error(e);
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [rooms, selectedDate]);

    return (
        <>
            <div className="mt-3 mb-3 flex items-center gap-2 lg:mt-4">
                <button className={`px-3 py-1 border rounded ${isToday ? "opacity-50 cursor-not-allowed" : ""}`} disabled={isToday} onClick={() => setSelectedDate((d) => dayjs(d).subtract(1, "day").format("YYYY-MM-DD"))}>
                    前日
                </button>

                <button className="px-3 py-1 border rounded" onClick={() => setSelectedDate(dayjs().format("YYYY-MM-DD"))}>
                    今日
                </button>

                <button className="px-3 py-1 border rounded" onClick={() => setSelectedDate((d) => dayjs(d).add(1, "day").format("YYYY-MM-DD"))}>
                    翌日
                </button>

                <div className="ml-auto font-semibold">
                    {selectedDate} / {reservationUnitMinutes}分
                </div>
            </div>

            <div ref={wrapRef} className="day-calendar-wrap h-[70vh] overflow-x-auto border">
                <FullCalendar
                    ref={(el) => (calRef.current = el)}
                    plugins={[interactionPlugin, scrollGridPlugin, resourceTimeGridPlugin, resourceTimelinePlugin]}
                    initialView="resourceTimeGridDay"
                    locale="ja"
                    initialDate={selectedDate}
                    resources={rooms.map((r, i) => ({ sortIndex: i, id: r.id, title: r.name }))}
                    resourceOrder="sortIndex"
                    // ✅ マーク(下) → 予約(上)
                    events={[...slotMarkEvents]}
                    eventOrder="order"
                    eventOrderStrict={true}
                    eventContent={eventContent}
                    selectable={true}
                    editable={true}
                    eventResizableFromStart={true}
                    // 時間グリッド設定（変更してもマーク生成が追従）
                    slotMinTime={slotMinTime}
                    slotMaxTime={slotMaxTime}
                    slotDuration={`00:${String(reservationUnitMinutes).padStart(2, "0")}:00`}
                    snapDuration={`00:${String(reservationUnitMinutes).padStart(2, "0")}:00`}
                    slotLabelFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
                    slotLabelInterval={{ hour: 1 }}
                    // 見た目/挙動
                    headerToolbar={false}
                    stickyHeaderDates={true}
                    datesAboveResources={true}
                    nowIndicator={false}
                    allDaySlot={false}
                    height="100%"
                    contentHeight="auto"
                    dayMinWidth={180}
                    resourceAreaWidth={180}
                    resourceAreaHeaderContent=""
                    eventOverlap={false}
                    slotEventOverlap={false}
                    // 許可判定
                    selectAllow={checkIsValid}
                    eventAllow={checkIsValid}
                    // ハンドラ
                    select={handleSelect}
                    unselectAuto={true}
                    eventDidMount={(info) => {
                        const ep: any = info.event.extendedProps;
                        if (ep?.kind !== "slotMark") return;

                        const el = info.el as HTMLElement;
                        const harness = el.closest(".fc-timegrid-event-harness, .fc-timegrid-event-harness-inset") as HTMLElement | null;
                        harness?.classList.add("slotmark-harness");
                    }}
                    slotLabelContent={(arg) => {
                        const d = arg.date;

                        if (labelBaseDayRef.current == null) {
                            labelBaseDayRef.current = d.getDate();
                        }

                        const dayOffset = d.getDate() - labelBaseDayRef.current;
                        const h = dayOffset * 24 + d.getHours();
                        const m = d.getMinutes();

                        const pad = (n: number) => String(n).padStart(2, "0");
                        return { html: `${pad(h)}:${pad(m)}` };
                    }}
                />
            </div>
        </>
    );
};

const eventContent = (arg: EventContentArg) => {
    const ep = arg.event.extendedProps;
    if (ep?.kind !== "slotMark") return null;

    const status: SlotStatus = ep.status;

    return (
        <div className="slot-mark-inner" aria-hidden="true">
            {status === "available" && (
                <div className="slot-ok">
                    <Image src="/reservation/dayCalendarAvailable.png" alt="dayCalendarAvailable" width={24} height={24} className="" />
                </div>
            )}
            {status === "unavailable" && (
                <div className="slot-ng">
                    <Image src="/reservation/dayCalendarUnavailable.png" alt="dayCalendarUnavailable" width={24} height={24} className="" />
                </div>
            )}
            {status === "outside" && (
                <div className="slot-out">
                    <Image src="/reservation/dayCalendarOutside.png" alt="dayCalendarOutside" width={12} height={12} className="" />
                </div>
            )}
        </div>
    );
};
