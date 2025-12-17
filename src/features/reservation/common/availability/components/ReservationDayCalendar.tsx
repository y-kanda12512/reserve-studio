"use client";

import { useEffect, useMemo, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import scrollGridPlugin from "@fullcalendar/scrollgrid";
import resourceTimeGridPlugin from "@fullcalendar/resource-timegrid";
import interactionPlugin, { EventResizeDoneArg } from "@fullcalendar/interaction";
import dayjs, { Dayjs } from "dayjs";
import isBetween from "dayjs/plugin/isBetween";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import "dayjs/locale/ja";
import { DateSelectArg, DateSpanApi, EventContentArg, EventDropArg, EventInput } from "@fullcalendar/core/index.js";
import resourceTimelinePlugin from "@fullcalendar/resource-timeline";
import { RoomReservationInfo } from "@/features/entries/room/types";
import { useRoomContext } from "@/features/reservation/roomSelection/contexts/RoomContext";

dayjs.extend(isBetween);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);
dayjs.locale("ja");

type PendingRange = {
    roomId: string;
    startTime: Dayjs;
    endTime: Dayjs;
    selectedRoom: RoomReservationInfo;
};

type Props = {
    currentDate: Dayjs;
    allowEdit: boolean;
    isClosedDay: boolean;
    reservationsByRoom: Record<string, Reservation[]>;
    roomBusinessTimes: Record<string, { start: dayjs.Dayjs; end: dayjs.Dayjs }>;
    storeBusinessTimes: {
        start: string;
        end: string;
    };
    onSelectRange: (p: PendingRange) => void;
    viewMode: "vertical" | "horizontal";
    onToggleView: () => void;
};

export const ReservationCalendar = ({ currentDate, allowEdit, isClosedDay, reservationsByRoom, roomBusinessTimes, onSelectRange, storeBusinessTimes, viewMode, onToggleView }: Props) => {
    const { rooms, currentRoom } = useRoomContext();
    //親の日付の変更を反映する
    const calRef = useRef<FullCalendar | null>(null);
    const scheduleMicrotask = (fn: () => void) => {
        if (typeof queueMicrotask === "function") {
            queueMicrotask(fn);
        } else {
            Promise.resolve().then(fn);
        }
    };

    //Reservaion型をEventInput型に変換
    const allEvents = useMemo(() => {
        const data = Object.entries(reservationsByRoom).flatMap(([, reservs]) =>
            reservs.map((r) => ({
                url: `/store/${r.storeId}/reservation-detail/${r.id}`,
                resourceId: r.roomId,
                id: r.id,
                title: r.reservationNumber ?? "予約",
                start: r.startTime,
                end: r.endTime,
                backgroundColor: r.status === "provisional" ? "#E8E5E5" : "#E2EFF7",
                extendedProps: r,
                classNames: ["is-reservation", r.status === "provisional" ? "is-provisional" : `${r.packType.toString()}`],
            }))
        );
        return data;
    }, [reservationsByRoom]);

    // 無効イベント生成（25時間表記により組み込みのbusinessHourがうまく動かないため）
    const unavailableEvents = useMemo(() => {
        const events: EventInput[] = [];

        // 定休日（終日無効）の場合は、その日の全時間帯を各部屋に背景イベントで付与
        if (isClosedDay) {
            const storeStart = dayjs(`${currentDate.format("YYYY-MM-DD")}T${storeBusinessTimes.start}`);
            const storeEnd = dayjs(`${currentDate.format("YYYY-MM-DD")}T${storeBusinessTimes.end}`);

            rooms.forEach((room) => {
                events.push({
                    resourceId: room.id,
                    start: storeStart.toISOString(),
                    end: storeEnd.toISOString(),
                    display: "background",
                    classNames: ["fc-unavailable"],
                });
            });
            return events;
        }

        rooms.forEach((room) => {
            const bt = roomBusinessTimes[room.id];
            if (!bt) return;

            const storeStart = dayjs(`${currentDate.format("YYYY-MM-DD")}T${storeBusinessTimes.start}`);
            const storeEnd = dayjs(`${currentDate.format("YYYY-MM-DD")}T${storeBusinessTimes.end}`);

            // 部屋が開く前
            if (bt.start.isAfter(storeStart)) {
                events.push({
                    resourceId: room.id,
                    start: storeStart.toISOString(),
                    end: bt.start.toISOString(),
                    display: "background",
                    classNames: ["fc-unavailable"],
                });
            }

            // 部屋が閉まった後
            if (bt.end.isBefore(storeEnd)) {
                events.push({
                    resourceId: room.id,
                    start: bt.end.toISOString(),
                    end: storeEnd.toISOString(),
                    display: "background",
                    classNames: ["fc-unavailable"],
                });
            }
        });
        return events;
    }, [rooms, roomBusinessTimes, storeBusinessTimes, currentDate, isClosedDay]);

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

    const handleDrag = (info: EventDropArg) => {
        const s = info.event.start;
        const e = info.event.end;
        if (!(s && e)) return;
        console.log(`[予約時間・部屋移動]`);
        return true;
    };

    const handleResize = (info: EventResizeDoneArg) => {
        const s = info.event.start,
            e = info.event.end;
        if (!(s && e)) return;
        console.log(`[予約日時修正]`);
        return true;
    };

    const checkIsValid = (info: DateSpanApi) => {
        if (isClosedDay) return false;
        const roomId = info.resource?.id as string | undefined;
        if (!roomId) return false;
        const bt = roomBusinessTimes[roomId];
        if (!bt) return false;

        const s = dayjs(info.start);
        const e = dayjs(info.end);
        const allow = s.isSameOrAfter(bt.start) && e.isSameOrBefore(bt.end);
        return allow;
    };

    useEffect(() => {
        const api = calRef.current?.getApi();
        if (!api) return;
        const shown = dayjs(api.getDate());
        if (shown.isSame(currentDate, "day")) return;
        scheduleMicrotask(() => api.gotoDate(currentDate.toDate()));
    }, [currentDate]);

    // 縦横の切り替えを反映
    useEffect(() => {
        const api = calRef.current?.getApi();
        if (!api) return;
        scheduleMicrotask(() => api.changeView(viewMode === "vertical" ? "resourceTimeGridDay" : "resourceTimelineDay"));
    }, [viewMode]);

    return (
        <>
            <div className="mt-6">
                {/* 本体 */}
                <div className="flex justify-end mb-2">
                    <button onClick={onToggleView} className="px-3 py-1 text-sm bg-blue-500 text-white rounded">
                        {viewMode === "vertical" ? "横向き表示にする" : "縦向き表示にする"}
                    </button>
                </div>

                <div className={`calendar-wrap ${viewMode === "vertical" ? "is-vertical" : "is-horizontal"} h-[70vh] overflow-x-auto border border-light-gray`}>
                    <FullCalendar
                        ref={(el) => {
                            calRef.current = el;
                        }}
                        plugins={[interactionPlugin, scrollGridPlugin, resourceTimeGridPlugin, resourceTimelinePlugin]}
                        resources={rooms.map((r, i) => ({
                            sortIndex: i,
                            id: r.id,
                            title: r.name,
                        }))}
                        initialView="resourceTimeGridDay"
                        locale={"ja"}
                        scrollTime={"08:00:00"}
                        slotMinTime={storeBusinessTimes.start}
                        slotMaxTime={storeBusinessTimes.end}
                        slotDuration={`00:${String(currentRoom.reservationUnitMinutes)}:00`}
                        slotLabelFormat={{
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                        }}
                        eventOverlap={false}
                        resourceOrder={"sortIndex"}
                        initialDate={currentDate.format("YYYY-MM-DD")}
                        events={[...allEvents, ...unavailableEvents]}
                        eventContent={EventContent}
                        unselectAuto={true}
                        headerToolbar={false}
                        stickyHeaderDates={true}
                        datesAboveResources={true}
                        expandRows={false}
                        nowIndicator={true}
                        allDaySlot={false}
                        selectable={allowEdit}
                        editable={allowEdit}
                        contentHeight={"auto"}
                        height="100%"
                        resourceAreaHeaderContent=""
                        dayMinWidth={180}
                        resourceAreaWidth={180}
                        slotLabelInterval={{
                            hour: 1,
                        }}
                        slotEventOverlap={false}
                        // 範囲選択の許可（falseなら無効＆禁止マークを出す）
                        selectAllow={checkIsValid}
                        // 既存イベントの移動/リサイズの許可
                        eventAllow={checkIsValid}
                        //空セルのドラッグイベント
                        select={handleSelect}
                        //イベントのドラッグイベント
                        eventDrop={handleDrag}
                        //イベントのサイズ変更
                        eventResize={handleResize}
                    />
                </div>
            </div>
        </>
    );
};

// セルに表示させる内容
const EventContent = (arg: EventContentArg) => {
    const e = arg.event;
    const resrev = e.extendedProps as Reservation;
    if (e.display === "background" || e.display === "inverse-background" || !resrev) {
        return { html: "" };
    }

    const displayName = resrev.provisionalName ?? resrev.userName;
    const packName = getPackName({
        status: resrev.status,
        packType: resrev.packType as PackType,
    });
    const participantCount = resrev.participantCount;
    const bGColor = getBgColor({
        status: resrev.status,
        packType: resrev.packType as PackType,
    });

    return (
        <div className={`px-2 py-1 leading-tight flex flex-col gap-y-1 justify-between`}>
            <div className="flex justify-center gap-x-2 items-center">
                <div className="text-[14px] font-semibold truncate text-black">{displayName}</div>

                <div
                    className={`inline-block text-[11px] px-0 py-1 rounded w-[4rem] text-center`}
                    style={{
                        backgroundColor: bGColor || undefined,
                    }}
                >
                    {packName}
                </div>
            </div>
            <div className="flex justify-center gap-x-2 items-center">
                <div className="text-[14px] font-semibold truncate text-black">{`${participantCount}名`}</div>
                <MicrophoneIcon className="h-5 w-5 text-black" />
            </div>
        </div>
    );
};

export function getBgColor({ status, packType }: { status: ReservationStatus | undefined; packType: PackType | undefined }) {
    if (!status || !packType) {
        return "";
    }
}

// export function getBgColor({
//   status,
//   packType,
// }: {
//   status: ReservationStatus | undefined;
//   packType: PackType | undefined;
// }) {
//   if (!status || !packType) {
//     return '';
//   }
//   if (status === 'provisional') {
//     return '#E8E5E5';
//   } else if (packType === 'morning') {
//     return '#F7F0E2';
//   } else if (packType === 'day') {
//     return '#CEF4E9';
//   } else if (packType === 'night') {
//     return '#F2E2F7';
//   } else {
//     return '#E2EFF7';
//   }
// }
