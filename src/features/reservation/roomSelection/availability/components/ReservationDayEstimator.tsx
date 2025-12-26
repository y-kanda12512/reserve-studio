"use client";

import Image from "next/image";

import { useRoomContext } from "../../contexts/RoomContext";
import { Button } from "@/components/elements/button";
import { useStoreContext } from "@/features/reservation/common/contexts/StoreContext";
import { useEffect, useMemo, useState } from "react";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { formatSelectedDate, parseExtendedTimeToDate, reservationTimeCalculation, validateReservation } from "@/features/reservation/common/utils/timeZoneFunctions";
import dayjs from "dayjs";
import { getWeekdayKeyFromYmd } from "@/utils/dateUtils";
import { convertDecimalHourToDate } from "@/features/reservation/common/utils/timeZoneFunctions";
import { Estimate } from "@/features/entries/estimate/types";
import { toast } from "react-toastify";
import { postEstimate } from "@/features/entries/estimate/api";
import { InlineSpinner } from "@/components/elements/spinner";
import { createReservationTimeString } from "@/features/reservation/common/availability/utils/resultStringFunctions";
import { toPgTimestamp } from "@/utils/toPgTimestamp";

type Props = {
    selectedDate: string;
};

export const ReservationDayEstimator = ({ selectedDate }: Props) => {
    const { reservationData, setReservationData } = useReservationContext();
    const { currentStore } = useStoreContext();
    const { currentRoom } = useRoomContext();
    const reservationUnitMinutes = 15;
    const [totalReservationHours, setTotalReservationHours] = useState<string>("");
    const [totalReservationMinutes, setTotalReservationMinutes] = useState<string>("");
    const [estimateData, setEstimateData] = useState<Estimate | undefined>();
    const [estimateIsLoading, setEstimateIsLoading] = useState(false);
    const reservationStartDateTimeString = reservationData.startTime;
    const reservationEndDateTimeString = reservationData.endTime;
    const [participantCount, setParticipantCount] = useState<number>(1);
    const selectedDateFormatted = useMemo(() => {
        if (!selectedDate) return;
        return formatSelectedDate(selectedDate);
    }, [selectedDate]);
    const startTime = reservationData.startTimeOnly ?? "";
    const endTime = reservationData.endTimeOnly ?? "";
    const showPriceRow = !!endTime && (estimateIsLoading || !!estimateData);
    const formatExtendedTime = (dt: Date, ymd: string) => {
        const base = dayjs(ymd).startOf("day");
        const minutes = dayjs(dt).diff(base, "minute");
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        const pad = (n: number) => String(n).padStart(2, "0");
        return `${pad(h)}:${pad(m)}`;
    };

    const timeSlots = useMemo(() => {
        if (!selectedDate) return [];

        const weekdayKey = getWeekdayKeyFromYmd(selectedDate);
        const found = currentStore.businessHours.find((d) => d.dayType === weekdayKey);
        if (!found) return [];

        const { businessStartDate, businessEndDate } = convertDecimalHourToDate(found.startTime, found.endTime, selectedDate);

        const slots: string[] = [];
        for (let t = dayjs(businessStartDate); t.isBefore(businessEndDate); t = t.add(reservationUnitMinutes, "minute")) {
            slots.push(formatExtendedTime(t.toDate(), selectedDate));
        }
        return slots;
    }, [selectedDate, currentStore.businessHours]);

    const endSlots = useMemo(() => {
        if (!startTime) return [];
        const i = timeSlots.indexOf(startTime);
        if (i < 0) return [];
        return timeSlots.slice(i + 1);
    }, [timeSlots, startTime]);

    const handleParticipantCount = (count: number) => {
        setParticipantCount(count);
        setReservationData({ participantCount: count });
    };

    const handleStartTimeChange = (v: string) => {
        // 開始を変えたら見積もりは無効になるのでクリア
        setEstimateData(undefined);

        // startTimeOnly が空なら全部空に戻す
        if (!v) {
            setReservationData({
                startTimeOnly: "",
                startTime: "",
                endTimeOnly: "",
                endTime: "",
                packId: null,
                packName: null,
                regularAmount: 0,
                rentalAmount: 0,
                totalAmount: 0,
            });
            return;
        }

        const startDate = parseExtendedTimeToDate(selectedDate, v);

        setReservationData({
            startTimeOnly: v,
            startTime: toPgTimestamp(startDate),

            endTimeOnly: "",
            endTime: "",

            packId: null,
            packName: null,
            regularAmount: 0,
            rentalAmount: 0,
            totalAmount: 0,
        });
    };

    const handleEndTimeChange = (v: string) => {
        setEstimateData(undefined);

        if (!v) {
            setReservationData({
                endTimeOnly: "",
                endTime: "",
                packId: null,
                packName: null,
                regularAmount: 0,
                rentalAmount: 0,
                totalAmount: 0,
            });
            return;
        }

        const endDate = parseExtendedTimeToDate(selectedDate, v);

        setReservationData({
            endTimeOnly: v,
            endTime: toPgTimestamp(endDate),

            packId: null,
            packName: null,
            regularAmount: 0,
            rentalAmount: 0,
            totalAmount: 0,
        });
    };

    const validation = useMemo(() => {
        if (!currentRoom) return null;

        return validateReservation({
            selectedDate,
            startTimeOnly: startTime,
            endTimeOnly: endTime,

            unavailableTimes: reservationData.unavailableTimes ?? [],

            reservationUnitMinutes: currentRoom.reservationUnitMinutes,
            minReservationMinutes: currentRoom.minReservationMinutes,
            startIntervalMinutes: currentRoom.startIntervalMinutes,
        });
    }, [currentRoom, selectedDate, startTime, endTime, reservationData.unavailableTimes]);

    const errorMessages = useMemo(() => {
        if (!validation) return [];
        const { errors } = validation;

        const msgs: string[] = [];
        if (errors.hasOverlap) msgs.push("この時間帯はすでに他の予約が入っています。別の時間帯を選択してください。");
        if (errors.unitNotDivisible) msgs.push(`このスタジオは${currentRoom?.reservationUnitMinutes}分単位の予約のみ選択できます。再度予約時間を選択してください。`);
        if (errors.belowMin) msgs.push(`このスタジオは ${currentRoom?.minReservationMinutes ?? 0}分以上のご利用が必要です。予約時間を延長して再度お試しください。`);
        if (errors.invalidStartMinute) msgs.push(`予約開始時間は毎時${String(currentRoom?.startIntervalMinutes ?? 0).padStart(2, "0")}分〜開始で選択してください。`);

        return msgs;
    }, [validation, currentRoom?.reservationUnitMinutes, currentRoom?.minReservationMinutes, currentRoom?.startIntervalMinutes]);
    const isDisabled = !validation?.isValid;

    useEffect(() => {
        if (!startTime || !endTime) {
            setTotalReservationHours("");
            setTotalReservationMinutes("");
            return;
        }

        const { hours, minutes } = reservationTimeCalculation(startTime.split(":")[0], startTime.split(":")[1], endTime.split(":")[0], endTime.split(":")[1]);

        setTotalReservationHours(hours);
        setTotalReservationMinutes(minutes);
    }, [startTime, endTime]);

    useEffect(() => {
        if (!currentStore?.id || !currentRoom?.id) return;
        if (!reservationStartDateTimeString || !reservationEndDateTimeString) return;
        if (!reservationData.participantCount) return;

        let cancelled = false;

        const createEstimate = async () => {
            const estimateRequestBody = {
                storeId: currentStore.id,
                roomId: currentRoom.id,
                startTime: reservationStartDateTimeString,
                endTime: reservationEndDateTimeString,
                participantCount: reservationData.participantCount,
            };

            setEstimateIsLoading(true);
            try {
                const data = await postEstimate(estimateRequestBody);
                if (!cancelled) setEstimateData(data ?? null);
            } catch {
                if (!cancelled) toast.error("見積もり情報の取得に失敗しました");
            } finally {
                if (!cancelled) setEstimateIsLoading(false);
            }
        };

        createEstimate();

        return () => {
            cancelled = true;
        };
    }, [currentStore?.id, currentRoom?.id, reservationStartDateTimeString, reservationEndDateTimeString, reservationData.participantCount]);

    useEffect(() => {
        if (!estimateData) return;

        setReservationData({
            regularAmount: estimateData.regularAmount,
            rentalAmount: estimateData.amount,
            totalAmount: estimateData.amount,
            packName: estimateData.packName,
            packId: estimateData.packId,
        });
    }, [estimateData]);

    if (!currentRoom) return null;

    return (
        <div className="h-[60vh] overflow-y-auto">
            <p className="text-2xl font-bold text-lg">スタジオ予約詳細</p>
            <div className="mt-4">
                <p className="text-sm font-semibold">スタジオ情報</p>
                <div className="mt-2 rounded-xl bg-white">
                    <div className="flex flex-col justify-between lg:flex-row lg:gap-x-4">
                        <Image src={currentRoom.imageUrl1} width={200} height={138} alt="スタジオ画像" className="hidden w-full object-cover rounded lg:max-w-[200px] lg:max-h-[138px] lg:block" />
                        <div className="grow lg:mt-0">
                            <dl className="flex flex-col text-sm gap-y-3 lg:gap-y-4">
                                <div className="flex">
                                    <dt className="w-[64px] shrink-0 text-[11px] text-darkGray2">店名</dt>
                                    <dd className="text-sm font-bold">{currentStore.name}</dd>
                                </div>
                                <div className="flex">
                                    <dt className="w-[64px] shrink-0 text-[11px] text-darkGray2">部屋</dt>
                                    <dd className="text-sm font-bold">{currentRoom.name}</dd>
                                </div>
                                <div className="flex">
                                    <dt className="w-[64px] shrink-0 text-[11px] text-darkGray2">料金</dt>
                                    <dd className="text-sm font-bold">
                                        ¥{currentRoom.baseHourlyRate}〜<span className="text-xs font-light">/時間</span>
                                    </dd>
                                </div>
                                <div className="flex">
                                    <dt className="w-[64px] shrink-0 text-[11px] text-darkGray2">帖数</dt>
                                    <dd className="text-sm font-bold">{currentRoom.floorArea}帖</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-6">
                <h3 className="text-sm font-semibold">予約詳細</h3>
                <div className="mt-2 rounded-xl p-4 bg-dayEstimateModalBody lg:p-5">
                    <div className="flex flex-col gap-y-4">
                        <div className="flex flex-col justify-between gap-y-2 lg:flex-row lg:items-center">
                            <div className="text-sm font-semibold">利用日時</div>
                            <div className="flex flex-col gap-y-1 gap-x-2 justify-between sm:flex-row sm:items-center">
                                <p className="text-sm font-semibold">{selectedDateFormatted ?? ""}</p>
                                <div className="flex items-center gap-x-1">
                                    <select title="開始時間" className="rounded-[4px] border border-darkGray5 bg-white pl-2 pr-4 py-2 text-xs font-semibold min-w-[84px] lg:pr-5" value={startTime} onChange={(e) => handleStartTimeChange(e.target.value)}>
                                        <option value="">--</option>
                                        {timeSlots.map((t) => (
                                            <option key={t} value={t}>
                                                {t}
                                            </option>
                                        ))}
                                    </select>
                                    <span className="font-semibold">〜</span>
                                    <select title="終了時間" className="rounded-[4px] border border-darkGray5 bg-white pl-2 pr-4 py-2 text-xs font-semibold lg:pr-5" value={endTime} onChange={(e) => handleEndTimeChange(e.target.value)} disabled={!startTime}>
                                        <option value="">--</option>
                                        {endSlots.map((t) => (
                                            <option key={t} value={t}>
                                                {t}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="text-sm font-semibold">利用人数</div>
                            <div className="flex items-center gap-2">
                                <select title="利用人数" value={participantCount} onChange={(e) => handleParticipantCount(parseInt(e.target.value, 10))} className="w-[92px] rounded-md border bg-white px-3 py-2 text-sm font-semibold shadow-sm">
                                    {Array.from({ length: currentRoom?.maxCapacity ?? 0 }, (_, i) => (
                                        <option key={i + 1} value={i + 1}>
                                            {i + 1}
                                        </option>
                                    ))}
                                </select>
                                <span className="text-sm font-semibold">人</span>
                            </div>
                        </div>
                        <div className="flex flex-col justify-between gap-y-3">
                            <div className="text-sm font-semibold">スタジオ利用料金</div>

                            <div className={`flex items-center gap-2 ${showPriceRow ? "" : "hidden"}`}>
                                {!estimateIsLoading ? (
                                    <>
                                        <p className="font-semibold whitespace-nowrap text-sm lg:text-base lg:w-[220px] lg:mr-[80px]">{estimateData?.rateType === "hourly" ? "通常料金" : estimateData?.packName}</p>

                                        <div className="flex justify-between gap-x-[20px] w-full">
                                            <div>
                                                ¥<span className="text-sm lg:text-base">{estimateData?.amount}</span> / <span className="text-sm lg:text-base">{createReservationTimeString(totalReservationHours, totalReservationMinutes)}</span>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <InlineSpinner />
                                )}
                            </div>
                            <div className={`flex items-center justify-between gap-2 ${showPriceRow ? "hidden" : ""}`}>
                                <div className="text-sm font-semibold text-darkGray2">--</div>
                                <span className="text-sm text-darkGray2">--</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {errorMessages.length > 0 && (
                <div className="mt-4 px-2 py-3 rounded-lg border border-notification bg-estimateError text-notification">
                    <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
                        {errorMessages.map((m) => (
                            <li key={m}>{m}</li>
                        ))}
                    </ul>
                </div>
            )}
            <div className="flex gap-y-4 flex-col mt-4 lg:flex-row-reverse lg:gap-x-4">
                <Button isDisabled={isDisabled}>オプション選択へ進む</Button>
                <Button intent="cancel">戻る</Button>
            </div>
        </div>
    );
};
