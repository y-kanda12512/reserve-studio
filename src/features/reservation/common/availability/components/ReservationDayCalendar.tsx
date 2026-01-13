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
import { useStoreContext } from "../../contexts/StoreContext";
import { BusinessHours } from "@/features/entries/store/types";
import { ReservationDayCalendarHeader } from "./ReservationDayCalendarHeader";
import { useReservationContext } from "../../contexts/ReservationContext";
import { toPgTimestamp } from "@/utils/toPgTimestamp";
import { ReservationsByRoom } from "../types/reservationsByRoom";
import { DayCalendarSlotStatus } from "../types/dayCalendarSlotStatus";
import { DismissibleModal } from "@/components/elements/modal/DismissibleModal";
import { PhoneButton } from "@/components/elements/button/PhoneButton";
import { Button } from "@/components/elements/button";
import { PendingRange } from "../types/pendingRange";
import { ReservationDayCalendarStatuses } from "./ReservationDayCalendarStatus";

dayjs.extend(isBetween);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);
dayjs.locale("ja");

type TooltipState = { open: false } | { open: true; text: string; x: number; y: number };

type Props = {
    selectedDate: string;
    setSelectedDate: Dispatch<SetStateAction<string>>;
    setIsResultModalOpen: Dispatch<SetStateAction<boolean>>;
};

export const ReservationDayCalendar = ({ selectedDate, setSelectedDate, setIsResultModalOpen }: Props) => {
    const wrapRef = useRef<HTMLDivElement | null>(null);
    const handlerMapRef = useRef(new WeakMap<HTMLElement, { pointer: (e: PointerEvent) => void; touch: (e: TouchEvent) => void }>());
    const { setReservationData } = useReservationContext();
    const { currentStore } = useStoreContext();
    const { rooms, setCurrentRoom } = useRoomContext();
    const reservationUnitMinutes = 15;
    const labelBaseDayRef = useRef<number | null>(null);
    const [reservationsByRoom, setReservationsByRoom] = useState<ReservationsByRoom>({});
    const calRef = useRef<FullCalendar | null>(null);
    const today = useMemo(() => dayjs().startOf("day"), []);
    const weekdayKey = getWeekdayKeyFromYmd(selectedDate);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [tooltip, setTooltip] = useState<TooltipState>({ open: false });
    const tooltipRef = useRef<HTMLDivElement | null>(null);

    const storeHours = useMemo(() => {
        const found = currentStore.businessHours.find((d): d is BusinessHours & { dayType: string } => d.dayType === weekdayKey);
        if (!found) throw new Error(`currentStore.businessHours に dayType=${weekdayKey} がありません`);

        return convertDecimalHourToDate(found.startTime, found.endTime, selectedDate);
    }, [currentStore.businessHours, weekdayKey, selectedDate]);

    const onSelectRange = (range: PendingRange) => {
        setReservationData({
            selectedDate,
            startTimeOnly: range.startTime.format("HH:mm"),
            endTimeOnly: range.endTime.format("HH:mm"),
            startTime: toPgTimestamp(range.startTime.toDate()),
            endTime: toPgTimestamp(range.endTime.toDate()),
            unavailableTimes: reservationsByRoom[range.roomId] ?? [],
        });

        const found = rooms.find((room) => room.id === range.roomId);
        setCurrentRoom(found ?? null);

        setIsResultModalOpen(true);
    };

    const { slotMinTime, slotMaxTime } = useMemo(() => {
        const base = dayjs(selectedDate).startOf("day");

        const toSlotTime = (dt: Date) => {
            const minutes = dayjs(dt).diff(base, "minute");
            const h = Math.floor(minutes / 60);
            const m = minutes % 60;
            return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`;
        };

        return {
            slotMinTime: toSlotTime(storeHours.businessStartDate),
            slotMaxTime: toSlotTime(storeHours.businessEndDate),
        };
    }, [storeHours, selectedDate]);

    const scheduleMicrotask = (fn: () => void) => {
        if (typeof queueMicrotask === "function") queueMicrotask(fn);
        else Promise.resolve().then(fn);
    };

    const isWithinDelay = (slotStart: Date) => {
        const deadlineMin = currentStore?.webReservationDeadlineMinutes ?? 0;
        if (deadlineMin <= 0) return false;

        const diffMs = slotStart.getTime() - Date.now();
        return diffMs >= 0 && diffMs <= deadlineMin * 60 * 1000;
    };

    const hasOverlapReservation = (roomId: string, start: Dayjs, end: Dayjs) => {
        const list = reservationsByRoom[roomId] ?? [];
        return list.some((reservation) => {
            const reservationStartTime = dayjs(reservation.startTime);
            const reservationEndTime = dayjs(reservation.endTime);
            return reservationStartTime.isBefore(end) && reservationEndTime.isAfter(start);
        });
    };

    const slotMarkEvents: EventInput[] = useMemo(() => {
        const events: EventInput[] = [];

        const storeStart = dayjs(storeHours.businessStartDate);
        const storeEnd = dayjs(storeHours.businessEndDate);

        rooms.forEach((room) => {
            const now = dayjs();
            const isToday = selectedDate === today.format("YYYY-MM-DD");
            const releaseDateTime = dayjs(room?.reservationReleaseDateTime);
            const releaseDateYmd = dayjs(releaseDateTime).format("YYYY-MM-DD");
            const currentRoomDayKey = room.operatingHours[getWeekdayKeyFromYmd(selectedDate)];
            const roomBusinessHours = convertDecimalHourToDate(currentRoomDayKey.startTime, currentRoomDayKey.endTime, selectedDate);
            const isClosedDay = room.operatingHours[getWeekdayKeyFromYmd(selectedDate)].isClosed;
            const isUnReleaseDate = releaseDateYmd <= selectedDate && now.toDate() < releaseDateTime.toDate();
            const startIntervalMinutes = room.startIntervalMinutes ?? 0;
            const mm = String(startIntervalMinutes).padStart(2, "0");
            const tooltipText = `予約開始時間は毎時${mm}分〜開始で選択してください`;

            for (let t = storeStart.clone(); t.isBefore(storeEnd); t = t.add(reservationUnitMinutes, "minute")) {
                const start = t;
                const end = t.add(reservationUnitMinutes, "minute");

                const isPast = isToday && end.isSameOrBefore(now);
                const isOverlappingNow = isToday && start.isBefore(now) && end.isAfter(now);
                let status: DayCalendarSlotStatus = "outside";

                if (isOverlappingNow) {
                    status = "outside";
                } else if (!isPast && !isClosedDay && !isUnReleaseDate) {
                    const withinRoomHours = start.isSameOrAfter(roomBusinessHours.businessStartDate) && end.isSameOrBefore(roomBusinessHours.businessEndDate);

                    if (withinRoomHours) {
                        const isReserved = hasOverlapReservation(room.id, start, end);

                        if (isReserved) {
                            status = "unavailable";
                        } else {
                            const shouldShowTel = currentStore?.phoneIconVisible && isToday && isWithinDelay(start.toDate());

                            if (shouldShowTel) {
                                status = "tel";
                            } else {
                                status = start.minute() === startIntervalMinutes ? "startable" : "notStartable";
                            }
                        }
                    }
                }

                events.push({
                    id: `mark-${room.id}-${start.format("YYYYMMDDHHmm")}`,
                    resourceId: room.id,
                    start: start.toDate(),
                    end: end.toDate(),
                    editable: false,
                    classNames: ["fc-slot-mark", status === "startable" ? "is-startable" : status === "notStartable" ? "is-not-startable" : status === "unavailable" ? "is-ng" : status === "tel" ? "is-tel" : "is-out"],

                    extendedProps: {
                        kind: "slotMark",
                        status,
                        order: 1,
                        tooltipText: status === "notStartable" ? tooltipText : undefined,
                    },
                });
            }
        });

        return events;
    }, [rooms, selectedDate, reservationUnitMinutes, reservationsByRoom, storeHours, today]);

    const checkIsValid = (info: DateSpanApi) => {
        const roomId = info.resource?.id as string | undefined;
        if (!roomId) return false;

        const now = dayjs();
        const isToday = selectedDate === now.format("YYYY-MM-DD");
        const startAt = dayjs(info.start);
        const endAt = dayjs(info.end);
        if (isToday && (startAt.isBefore(now) || endAt.isBefore(now))) return false;
        if (isToday && currentStore?.phoneIconVisible && isWithinDelay(startAt.toDate())) return false;

        const room = rooms.find((r) => r.id === roomId);
        if (!room) return false;

        const dayKey = getWeekdayKeyFromYmd(selectedDate);
        const oh = room.operatingHours?.[dayKey];
        if (!oh || oh.isClosed) return false;

        const selectedHours = convertDecimalHourToDate(oh.startTime, oh.endTime, selectedDate);

        const within = startAt.isSameOrAfter(selectedHours.businessStartDate) && endAt.isSameOrBefore(selectedHours.businessEndDate);
        if (!within) return false;

        if (hasOverlapReservation(roomId, startAt, endAt)) return false;

        return true;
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

    const openTooltipFromEventEl = (eventEl: HTMLElement, text: string) => {
        calRef.current?.getApi()?.unselect();

        const harness = (eventEl.closest(".fc-timegrid-event-harness, .fc-timegrid-event-harness-inset") as HTMLElement | null) ?? eventEl;

        const rect = harness.getBoundingClientRect();
        const GAP = 8;

        setTooltip({
            open: true,
            text,
            x: rect.left + rect.width / 2,
            y: rect.top - GAP,
        });
    };

    useEffect(() => {
        labelBaseDayRef.current = null;
    }, [selectedDate]);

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

    useEffect(() => {
        if (!tooltip.open) return;

        const onWindowScroll = () => {
            setTooltip({ open: false });
        };

        window.addEventListener("scroll", onWindowScroll, { passive: true, capture: true });

        return () => {
            window.removeEventListener("scroll", onWindowScroll, true);
        };
    }, [tooltip.open]);

    useEffect(() => {
        if (!tooltip.open) return;

        const onPointerDown = (e: PointerEvent) => {
            const t = e.target as HTMLElement | null;
            if (!t) return;

            if (tooltipRef.current?.contains(t)) return;
            if (t.closest(".fc-slot-mark.is-not-startable")) return;
            setTooltip({ open: false });
        };

        document.addEventListener("pointerdown", onPointerDown, true);
        return () => document.removeEventListener("pointerdown", onPointerDown, true);
    }, [tooltip.open]);

    return (
        <>
            <ReservationDayCalendarStatuses />
            <ReservationDayCalendarHeader selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
            <div ref={wrapRef} className="day-calendar-wrap h-[70vh] overflow-x-auto border [-webkit-tap-highlight-color:transparent]">
                <FullCalendar
                    ref={(el) => {
                        calRef.current = el;
                    }}
                    plugins={[interactionPlugin, scrollGridPlugin, resourceTimeGridPlugin, resourceTimelinePlugin]}
                    initialView="resourceTimeGridDay"
                    locale="ja"
                    initialDate={selectedDate}
                    resources={rooms.map((r, i) => ({ sortIndex: i, id: r.id, title: r.name }))}
                    resourceOrder="sortIndex"
                    events={[...slotMarkEvents]}
                    eventOrder="order"
                    eventOrderStrict={true}
                    eventContent={eventContent}
                    selectable={true}
                    editable={true}
                    eventResizableFromStart={true}
                    slotMinTime={slotMinTime}
                    slotMaxTime={slotMaxTime}
                    slotDuration={`00:${String(reservationUnitMinutes).padStart(2, "0")}:00`}
                    snapDuration={`00:${String(reservationUnitMinutes).padStart(2, "0")}:00`}
                    slotLabelFormat={{ hour: "2-digit", minute: "2-digit", hour12: false }}
                    slotLabelInterval={{ hour: 1 }}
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
                    selectAllow={checkIsValid}
                    eventAllow={checkIsValid}
                    select={handleSelect}
                    unselectAuto={true}
                    eventDidMount={(info) => {
                        const ep = info.event.extendedProps;
                        if (ep?.kind !== "slotMark") return;

                        const el = info.el as HTMLElement;
                        const harness = el.closest(".fc-timegrid-event-harness, .fc-timegrid-event-harness-inset") as HTMLElement | null;
                        harness?.classList.add("slotmark-harness");

                        if (ep.status === "notStartable") {
                            const text = ep.tooltipText as string | undefined;

                            const onPointerDown = (e: PointerEvent) => {
                                // mouse は今まで通り
                                if (e.pointerType === "mouse") {
                                    if (e.button !== 0) return;
                                    if (!text) return;

                                    e.preventDefault();
                                    e.stopPropagation();
                                    e.stopImmediatePropagation();
                                    openTooltipFromEventEl(info.el, text);
                                    return;
                                }

                                // touch/pen はここでは何もしない（touchstart側で潰す）
                            };

                            const onTouchStart = (e: TouchEvent) => {
                                if (!text) return;

                                // ★ これがないと FullCalendar の長押し選択が始まる
                                e.preventDefault();
                                e.stopPropagation();
                                e.stopImmediatePropagation();

                                openTooltipFromEventEl(info.el, text);
                            };

                            handlerMapRef.current.set(el, { pointer: onPointerDown, touch: onTouchStart });
                            el.addEventListener("pointerdown", onPointerDown, { capture: true });
                            el.addEventListener("touchstart", onTouchStart, { capture: true, passive: false });
                            // remove 用に touch も保存したいなら WeakMap を {pointer,touch} にするのが一番安全
                            // （今の制約のままなら、eventWillUnmount で touchstart も同じ参照で remove できるよう保持してね）
                        }
                    }}
                    eventWillUnmount={(info) => {
                        const el = info.el as HTMLElement;
                        const handlers = handlerMapRef.current.get(el);
                        if (handlers) {
                            el.removeEventListener("pointerdown", handlers.pointer, { capture: true });
                            el.removeEventListener("touchstart", handlers.touch, { capture: true }); // ※ TS がうるさければここだけ型調整
                            handlerMapRef.current.delete(el);
                        }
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
                    eventClick={(clickInfo) => {
                        const ep = clickInfo.event.extendedProps;
                        if (ep?.kind !== "slotMark") return;
                        if (ep.status === "notStartable") {
                            const text = ep.tooltipText as string | undefined;
                            if (!text) return;

                            clickInfo.jsEvent.preventDefault();
                            clickInfo.jsEvent.stopPropagation();

                            openTooltipFromEventEl(clickInfo.el, text);
                            return;
                        }

                        if (ep.status === "tel") {
                            clickInfo.jsEvent.preventDefault();
                            clickInfo.jsEvent.stopPropagation();
                            setIsModalOpen(true);
                            return;
                        }

                        setTooltip({ open: false });
                    }}
                    longPressDelay={100}
                />
            </div>
            {tooltip.open && (
                <div ref={tooltipRef} className="fixed z-[9999] -translate-x-1/2 -translate-y-full w-[280px] max-w-none rounded-[10px] bg-[#504c46] text-white px-[14px] py-[12px] text-[14px] font-bold leading-[1.4] text-center break-words" style={{ left: tooltip.x, top: tooltip.y }} role="status" aria-live="polite">
                    {tooltip.text}
                    <span className="absolute left-1/2 -translate-x-1/2 -bottom-[9px] w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-[#504c46]" />
                </div>
            )}
            <DismissibleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="text-center">
                    <p className="leading-relaxed">お電話なら予約できる可能性があります。</p>
                    <div className="flex flex-col items-center justify-center mt-2 gap-y-4 lg:flex-row lg:gap-x-4 lg:mt-4">
                        <div className="w-full lg:max-w-[300px]">
                            <PhoneButton phoneNumber={currentStore?.phone ?? ""} />
                        </div>
                        <div className="w-full lg:max-w-[300px]">
                            <Button
                                intent="cancel"
                                onClick={() => {
                                    setIsModalOpen(false);
                                }}
                            >
                                戻る
                            </Button>
                        </div>
                    </div>
                </div>
            </DismissibleModal>
        </>
    );
};

const eventContent = (arg: EventContentArg) => {
    const ep = arg.event.extendedProps;
    if (ep?.kind !== "slotMark") return null;

    const status: DayCalendarSlotStatus = ep.status;

    return (
        <div className="slot-mark-inner" aria-hidden="true">
            {status === "startable" && (
                <div className="slot-startable">
                    <Image src="/reservation/dayCalendarStartable.png" alt="dayCalendarStartable" width={24} height={24} className="" />
                </div>
            )}
            {status === "notStartable" && (
                <div className="slot-notStartable">
                    <Image src="/reservation/dayCalendarNotStartable.png" alt="dayCalendarNotStartable" width={24} height={24} className="" />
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
            {status === "tel" && (
                <div className="slot-tel">
                    <Image src="/reservation/phoneIcon.png" alt="phone" width={18} height={18} />
                </div>
            )}
        </div>
    );
};
