"use client";

import Image from "next/image";
import React, { Dispatch, SetStateAction, useCallback, useEffect, useMemo, useState } from "react";
import { StartTimeSlot } from "@/features/reservation/common/availability/types/startTimeSlots";
import { EndTimeSlot } from "@/features/reservation/common/availability/types/endTimeSlots";
import { createReservationTimeString } from "@/features/reservation/common/availability/utils/resultStringFunctions";
import { formatSelectedDate, parseTimeToMinutes, getAvailableTimeSlots, reservationTimeCalculation, reservableJudge, convertDecimalHourToDate, formatDateToExtendedTimeString, findSlotDates, generateTimeSlots, isTimeAlignedToInterval } from "@/features/reservation/common/utils/timeZoneFunctions";
import { ReservationTimeSlotButton } from "@/features/reservation/common/availability/components/ReservationTimeSlotButton";
import { toPgTimestamp } from "@/utils/toPgTimestamp";
import { useReservationContext } from "@/features/reservation/common/contexts/ReservationContext";
import { useStoreContext } from "@/features/reservation/common/contexts/StoreContext";
import { Estimate } from "@/features/entries/estimate/types";
import { postEstimate } from "@/features/entries/estimate/api";
import { ReservationUnavailableTimes } from "@/features/entries/reservation/types";
import { getReservationUnavailableTimes } from "@/features/entries/reservation/api";
import { DayKey, RoomReservationInfo } from "@/features/entries/room/types";
import { getWeekdayEn } from "@/utils/dateUtils";
import { SlotStatus } from "@/features/reservation/common/availability/types/slotStatus";
import { DismissibleModal } from "@/components/elements/modal/DismissibleModal";
import { Button } from "@/components/elements/button";
import { PhoneButton } from "@/components/elements/button/PhoneButton";
import { toast } from "react-toastify";
import { InlineSpinner } from "@/components/elements/spinner";

type Props = {
    selectedDate: string;
    isReservable: boolean;
    setIsReservable: Dispatch<SetStateAction<boolean>>;
    currentRoom: RoomReservationInfo | null;
};

export const ReservationEstimator = ({ selectedDate, isReservable, setIsReservable, currentRoom }: Props) => {
    const { setReservationData } = useReservationContext();
    const { currentStore } = useStoreContext();
    const [reservations, setReservations] = useState<ReservationUnavailableTimes[]>([]);
    const [isLoadingReservations, setIsLoadingReservations] = useState(false);
    const [startTimeSlots, setStartTimeSlots] = useState<StartTimeSlot[]>([]);
    const [endTimeSlots, setEndTimeSlots] = useState<EndTimeSlot[]>([]);
    const [selectedDateFormatted, setSelectedDateFormatted] = useState<string>("");

    // HH:MM形式のタイムスロットボタンに付与された開始時間を受け取り、EndSlotsTimeのフィルターや計算に使用する
    const [reservationStartTimeString, setReservationStartTimeString] = useState<string>("");
    // HH:MM形式の終了時間を格納し、予約見積もり計算に使用する
    const [reservationEndTimeString, setReservationEndTimeString] = useState<string>("");

    // 実際にselectタグ内で出力する値
    const [reservationStartHour, setReservationStartHour] = useState<string>("--");
    const [reservationStartMinute, setReservationStartMinute] = useState<string>("--");
    const [reservationEndHour, setReservationEndHour] = useState<string>("--");
    const [reservationEndMinute, setReservationEndMinute] = useState<string>("--");

    // 予約時間を時間と分で分けて表示する用の変数
    const [totalReservationHours, setTotalReservationHours] = useState<string>("");
    const [totalReservationMinutes, setTotalReservationMinutes] = useState<string>("");

    // 現在選択されている曜日の営業時間
    const [operatingHourStartDate, setOperatingHourStartDate] = useState<Date>();
    const [operatingHourEndDate, setOperatingHourEndDate] = useState<Date>();

    // reservationDataに格納する値
    const [reservationStartDateTimeString, setReservationStartDateTimeString] = useState<string | undefined>(undefined);
    const [reservationEndDateTimeString, setReservationEndDateTimeString] = useState<string | undefined>(undefined);
    const [participantCount, setParticipantCount] = useState<number>(1);

    // 見積もりAPIを格納する変数
    const [estimateData, setEstimateData] = useState<Estimate | undefined>();
    const [estimateIsLoading, setEstimateIsLoading] = useState<boolean>(false);

    // 予約情報の表示可否
    const showPriceRow = reservationEndMinute !== "--" && (estimateIsLoading || !!estimateData);
    const [emptyBlockShow, setEmptyBlockShow] = useState<boolean>(true);
    const [timeGridBlockShow, setTimeGridBlockShow] = useState<boolean>(false);

    // 電話モーダル表示可否
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const minReservationMinutes = currentRoom?.minReservationMinutes ?? 60;
    const reservationUnitMinutes = currentRoom?.reservationUnitMinutes ?? 60;
    const reservationIconPaths = ["/reservation/reservationSlotReservationPossible.png", "/reservation/reservationSlotReservationNotPossible.png", "/reservation/reservationSlotCheck.png", "/reservation/phoneIcon.png"];

    const getStatusIcon = (status: "available" | "unavailable" | "selected" | "tel") => {
        switch (status) {
            case "available":
                return reservationIconPaths[0];
            case "unavailable":
                return reservationIconPaths[1];
            case "selected":
                return reservationIconPaths[2];
            case "tel":
                return reservationIconPaths[3];
            default:
                return "";
        }
    };

    const isWithinDelay = useCallback(
        (slotDate: Date) => {
            const diffMs = slotDate.getTime() - Date.now();
            return diffMs >= 0 && diffMs <= (currentStore?.webReservationDeadlineMinutes ?? 0) * 60 * 1000;
        },
        [currentStore?.webReservationDeadlineMinutes]
    );

    // 終了時間の候補を出力
    const getFilteredEndTimeSlots = (endSlots: EndTimeSlot[], startTimeString: string, minMinutes: number, unitMinutes: number): EndTimeSlot[] => {
        if (startTimeString === "--") return [];
        const start = parseTimeToMinutes(startTimeString);
        return endSlots.filter(({ time }) => {
            const candidate = parseTimeToMinutes(time);
            const diff = candidate - start;
            return candidate > start && diff >= minMinutes && isTimeAlignedToInterval(diff, unitMinutes);
        });
    };

    // 終了のタイムスロットを開始時間以降の時間のみにフィルターする
    const filteredEndTimeSlots = useMemo(() => {
        return getFilteredEndTimeSlots(endTimeSlots, reservationStartTimeString, minReservationMinutes, reservationUnitMinutes);
    }, [endTimeSlots, reservationStartTimeString, minReservationMinutes, reservationUnitMinutes]);

    // 終了時間をフィルターして出力
    const endHourOptions = useMemo(() => [...new Set(filteredEndTimeSlots.map(({ time }) => time.split(":")[0]))].sort((a, b) => +a - +b), [filteredEndTimeSlots]);

    // 終了分をフィルターして出力
    const endMinuteOptions = useMemo(() => (reservationEndHour === "--" ? [] : [...new Set(filteredEndTimeSlots.filter(({ time }) => time.startsWith(`${reservationEndHour}:`)).map(({ time }) => time.split(":")[1]))].sort((a, b) => +a - +b)), [filteredEndTimeSlots, reservationEndHour]);

    // 時間枠の更新とreservationStartTimeを更新して開始時間、開始分、終了時間、終了分を全て更新する
    const handleTimeSlotSelect = (selectedTime: string) => {
        setStartTimeSlots((prev) =>
            prev.map((slot) => ({
                ...slot,
                status: slot.time === selectedTime ? (slot.status === "selected" ? "available" : "selected") : slot.status === "selected" ? "available" : slot.status,
            }))
        );

        setReservationStartTimeString(selectedTime);
        setReservationEndTimeString("");

        const [hour, minute] = selectedTime.split(":");
        setReservationStartHour(hour);
        setReservationStartMinute(minute);
        setReservationEndHour("--");
        setReservationEndMinute("--");
        setEstimateData(undefined);

        setReservationData({
            startTimeOnly: `${hour}:${minute}`,
            endTime: "",
            endTimeOnly: "",
            packId: null,
            packName: null,
            regularAmount: 0,
            rentalAmount: 0,
        });
    };

    // 開始時間のドロップダウンから変更された場合
    const handleStartHourChange = (value: string) => {
        const [hour] = value.split(":");
        setReservationStartTimeString("");
        setReservationStartHour(hour);
        setReservationStartMinute("--");
        setReservationEndHour("--");
        setReservationEndMinute("--");
        setEstimateData(undefined);

        setReservationData({
            startTimeOnly: "",
            endTime: "",
            endTimeOnly: "",
            packId: null,
            packName: null,
            regularAmount: 0,
            rentalAmount: 0,
        });
    };

    // 開始分のドロップダウンから変更された場合
    const handleStartMinuteChange = (value: string) => {
        setReservationStartMinute(value);
        setReservationEndHour("--");
        setReservationEndMinute("--");
        setEstimateData(undefined);

        setReservationData({
            startTimeOnly: "",
            endTime: "",
            endTimeOnly: "",
            packId: null,
            packName: null,
            regularAmount: 0,
            rentalAmount: 0,
        });

        if (value === "--") {
            setReservationStartTimeString("");
        } else {
            const reservationStartTimeString = `${reservationStartHour}:${value}`;
            setReservationStartTimeString(reservationStartTimeString);
            setReservationData({
                startTimeOnly: reservationStartTimeString,
            });
        }
    };

    // 終了時間のドロップダウンから変更された場合
    const handleEndHourChange = (value: string) => {
        setReservationEndHour(value);
        setReservationEndMinute("--");
        setEstimateData(undefined);

        setReservationData({
            endTime: "",
            endTimeOnly: "",
            packId: null,
            packName: null,
            regularAmount: 0,
            rentalAmount: 0,
        });
    };

    // 終了分のドロップダウンから変更された場合
    const handleEndMinuteChange = (value: string) => {
        setReservationEndMinute(value);

        if (value === "--") {
            setEstimateData(undefined);
            setReservationData({
                rentalAmount: 0,
                endTime: "",
                endTimeOnly: "",
                packId: null,
                packName: null,
                regularAmount: 0,
            });
        } else {
            setEstimateData(undefined);
            setReservationData({
                endTimeOnly: `${reservationEndHour}:${value}`,
            });
        }
    };

    // 終了時間セット
    useEffect(() => {
        if (reservationEndHour !== "--" && reservationEndMinute !== "--") {
            setReservationEndTimeString(`${reservationEndHour}:${reservationEndMinute}`);
        } else {
            setReservationEndTimeString("");
        }
    }, [reservationEndHour, reservationEndMinute]);

    useEffect(() => {
        const weekDay = getWeekdayEn(selectedDate) as DayKey;
        const dailyHour = currentRoom?.operatingHours[weekDay];

        if (!dailyHour) {
            return;
        }

        const { startTime, endTime } = dailyHour;
        const result = convertDecimalHourToDate(startTime, endTime, selectedDate);

        setOperatingHourStartDate(result.businessStartDate);
        setOperatingHourEndDate(result.businessEndDate);
    }, [currentRoom, selectedDate]);

    const handleParticipantCount = (count: number) => {
        setParticipantCount(count);
        setReservationData({ participantCount: count });
    };

    // 日付が選択された場合の予約情報取得
    useEffect(() => {
        if (!selectedDate) return;

        const fetchReservations = async () => {
            if (currentRoom?.id && typeof currentRoom?.id === "string") {
                setIsLoadingReservations(true);

                try {
                    const data = await getReservationUnavailableTimes(currentRoom.id, selectedDate);

                    if (data) {
                        setReservations(data);
                    }
                } catch {
                    setReservations([]);
                    toast.error("予約情報が取得できませんでした。");
                } finally {
                    setIsLoadingReservations(false);
                }
            }
        };

        fetchReservations();
        setSelectedDateFormatted(formatSelectedDate(selectedDate));

        setReservationStartTimeString("");
        setReservationStartHour("--");
        setReservationStartMinute("--");
        setReservationEndTimeString("");
        setReservationEndHour("--");
        setReservationEndMinute("--");

        setReservationData({
            startTimeOnly: "",
            endTimeOnly: "",
        });

        setEmptyBlockShow(false);
        setTimeGridBlockShow(true);
    }, [selectedDate, currentRoom]);

    // 今日の日付がクリックされ、経過した時間は表示しない
    // 最終時間を終了時刻で選べるように予約時間をセットする
    useEffect(() => {
        if (!currentRoom || !operatingHourStartDate || !operatingHourEndDate || reservations === null) return;
        const businessHoursReservableSlots = generateTimeSlots(operatingHourStartDate, operatingHourEndDate, currentRoom.minReservationMinutes ?? 60);
        const reservableSlots = getAvailableTimeSlots(operatingHourStartDate, operatingHourEndDate, reservations, currentRoom.minReservationMinutes ?? 60);
        const endTimeDates = generateTimeSlots(operatingHourStartDate, operatingHourEndDate, currentRoom.reservationUnitMinutes);

        const isToday = () => {
            const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
            return ymd(new Date()) === selectedDate;
        };

        const currentTime = new Date();

        // 予約不可時間も含まれているbusinessHoursReservableSlotsをreservableSlotsを元に予約可否ステータスを設定
        setStartTimeSlots(
            businessHoursReservableSlots
                .filter((date) => date >= operatingHourStartDate && date <= operatingHourEndDate && (!isToday || date >= currentTime))
                .map((date): StartTimeSlot => {
                    const isReservable = reservableSlots.some((slot) => slot.getTime() === date.getTime());
                    const shouldShowTel = currentStore?.phoneIconVisible && isReservable && isWithinDelay(date);
                    const status: SlotStatus = !isReservable ? "unavailable" : shouldShowTel ? "tel" : "available";

                    return {
                        time: formatDateToExtendedTimeString(date, selectedDate),
                        status,
                        date: date,
                    };
                })
        );

        setEndTimeSlots(
            endTimeDates.map((date) => ({
                time: formatDateToExtendedTimeString(date, selectedDate),
                date: date,
            }))
        );
    }, [currentRoom, operatingHourStartDate, operatingHourEndDate, reservations, selectedDate]);

    // 最終的な予約時間を求める
    useEffect(() => {
        if (reservationStartHour !== "--" && reservationStartMinute !== "--" && reservationEndHour !== "--" && reservationEndMinute !== "--") {
            const { hours, minutes } = reservationTimeCalculation(reservationStartHour, reservationStartMinute, reservationEndHour, reservationEndMinute);
            setTotalReservationHours(hours);
            setTotalReservationMinutes(minutes);
        } else {
            setTotalReservationHours("");
            setTotalReservationMinutes("");
        }

        const reservableResult = reservableJudge(reservationStartHour, reservationStartMinute, reservationEndHour, reservationEndMinute, startTimeSlots);
        setIsReservable(reservableResult);
    }, [reservationStartHour, reservationStartMinute, reservationEndHour, reservationEndMinute, currentRoom?.baseHourlyRate]);

    // セレクトボタンから作動する
    useEffect(() => {
        setStartTimeSlots((prev) =>
            prev.map((slot) => {
                if (slot.status === "selected" && slot.time !== reservationStartTimeString) {
                    return { ...slot, status: "available" };
                }
                if (slot.time === reservationStartTimeString && slot.status !== "selected") {
                    return { ...slot, status: "selected" };
                }
                return slot;
            })
        );
    }, [reservationStartTimeString]);

    // 最終的に日付型の予約開始時間と終了時間を格納する
    useEffect(() => {
        const reservationStartTime = findSlotDates(reservationStartTimeString, startTimeSlots);
        const reservationEndTime = findSlotDates(reservationEndTimeString, endTimeSlots);

        if (reservationStartTime) {
            setReservationStartDateTimeString(toPgTimestamp(reservationStartTime));
        } else {
            setReservationStartDateTimeString("");
        }

        if (reservationEndTime) {
            setReservationEndDateTimeString(toPgTimestamp(reservationEndTime));
        } else {
            setReservationEndDateTimeString("");
        }
    }, [reservationStartTimeString, reservationEndTimeString, startTimeSlots, endTimeSlots]);

    // reservationDataのstartTime更新
    useEffect(() => {
        if (!reservationStartDateTimeString) return;
        setReservationData({
            startTime: reservationStartDateTimeString,
        });
    }, [reservationStartDateTimeString]);

    // reservationDataのendTime更新
    useEffect(() => {
        if (!reservationEndDateTimeString) return;
        setReservationData({
            endTime: reservationEndDateTimeString,
        });
    }, [reservationEndDateTimeString]);

    // 選択された予約の開始時刻、終了時間、人数、計算した金額を元に見積もりデータを作成、APIに見積もり情報を送信する
    useEffect(() => {
        if (!reservationStartDateTimeString || !reservationEndDateTimeString) return;

        const createEstimate = async () => {
            const estimateRequestBody = {
                storeId: currentStore!.id,
                roomId: currentRoom!.id,
                startTime: reservationStartDateTimeString,
                endTime: reservationEndDateTimeString,
                participantCount: participantCount,
            };

            setEstimateIsLoading(true);
            try {
                const data = await postEstimate(estimateRequestBody);

                if (data) {
                    setEstimateData(data);
                }
            } catch {
                toast.error("見積もり情報の取得に失敗しました");
            } finally {
                setEstimateIsLoading(false);
            }
        };

        createEstimate();
    }, [reservationStartDateTimeString, reservationEndDateTimeString, participantCount]);

    // 見積もりAPIから取得した合計金額を予約情報に入れる
    useEffect(() => {
        if (!estimateData) {
            return;
        }

        setReservationData({
            regularAmount: estimateData.regularAmount,
            rentalAmount: estimateData.amount,
            totalAmount: estimateData.amount,
            packName: estimateData.packName,
            packId: estimateData.packId,
        });
    }, [estimateData]);

    return (
        <>
            <div className={`empty-block h-fit mt-6 lg:mt-10 ${emptyBlockShow ? "" : "hidden"}`}>
                <div className={`w-full mx-auto max-w-[400px] py-10 px-6 border border-dashed border-accent text-center font-semibold lg:text-2xl`}>日付を選択してください</div>
            </div>
            <div className={`time-details ${timeGridBlockShow ? "" : "hidden"}`}>
                <div className=" pb-[24px] mt-[24px] pb-[24px] border-b border-lightGray4 first:mt-0 lg:mt-[40px]">
                    <h2 className="text-[14px] font-bold lg:text-[18px]">利用時間</h2>
                    {isLoadingReservations ? (
                        <InlineSpinner />
                    ) : startTimeSlots && startTimeSlots.length > 0 ? (
                        <div className="time-grid grid grid-cols-7 gap-1 mt-2 mini:grid-cols-5 lg:gap-2 lg:mt-4">
                            {startTimeSlots.slice(0, -1).map(({ time, status, date }) => {
                                const onSlotClick = status === "tel" ? () => setIsModalOpen(true) : () => handleTimeSlotSelect(time);
                                return <ReservationTimeSlotButton key={date.getTime()} time={time} status={status} onClick={onSlotClick} getStatusIcon={getStatusIcon} />;
                            })}
                        </div>
                    ) : (
                        <p className="mt-2 text-center">利用できる時間がありません。</p>
                    )}
                </div>
                <div className="flex flex-col">
                    <div className="flex flex-col py-[24px] border-b border-lightGray4 lg:flex-row lg:items-end lg:gap-x-[78px]">
                        <div className="flex gap-x-[15px] lg:flex-col lg:gap-y-[20px]">
                            <h2 className="text-[14px] font-bold lg:text-[18px]">予約時間</h2>
                            <p className="w-[160px] flex-shrink-0">{selectedDateFormatted}</p>
                        </div>
                        <div className="flex items-center justify-between mt-[12px] max-w-[400px] lg:mt-0">
                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:pointer-events-none mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] cursor-pointer mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
                                    title="開始時間"
                                    value={reservationStartHour}
                                    onChange={(e) => {
                                        const selectedHour = e.target.value;
                                        const fullTime = `${selectedHour}:00`;
                                        handleStartHourChange(fullTime);
                                    }}
                                >
                                    <option value="--">--</option>
                                    {[
                                        ...new Set(
                                            startTimeSlots
                                                .slice(0, -1)
                                                .filter((slot) => slot.status !== "unavailable" && !isWithinDelay(slot.date))
                                                .map(({ time }) => time.split(":")[0])
                                        ),
                                    ].map((hour) => (
                                        <option key={hour} value={hour}>
                                            {hour}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <span>：</span>

                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:pointer-events-none mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] cursor-pointer mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
                                    title="開始分"
                                    value={reservationStartMinute}
                                    onChange={(e) => {
                                        handleStartMinuteChange(e.target.value);
                                    }}
                                >
                                    {reservationStartHour === "--" ? (
                                        <option value="--">--</option>
                                    ) : (
                                        <>
                                            <option value="--">--</option>
                                            {[...new Set(startTimeSlots.filter((slot) => slot.status !== "unavailable" && !isWithinDelay(slot.date) && slot.time.split(":")[0] === reservationStartHour).map(({ time }) => time.split(":")[1]))]
                                                .sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
                                                .map((minute) => (
                                                    <option key={minute} value={minute}>
                                                        {minute}
                                                    </option>
                                                ))}
                                        </>
                                    )}
                                </select>
                            </div>

                            <span className="block px-[9px] mini:px-[4px] mini:text-[12px]">〜</span>

                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:pointer-events-none mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] cursor-pointer mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
                                    title="終了時間"
                                    value={reservationEndHour}
                                    onChange={(e) => {
                                        handleEndHourChange(e.target.value);
                                    }}
                                >
                                    {reservationStartTimeString === "" ? (
                                        <option value="--">--</option>
                                    ) : (
                                        <>
                                            <option value="--">--</option>
                                            {endHourOptions.map((hour) => (
                                                <option key={hour} value={hour}>
                                                    {hour}
                                                </option>
                                            ))}
                                        </>
                                    )}
                                </select>
                            </div>

                            <span>：</span>

                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:pointer-events-none mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] cursor-pointer mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
                                    title="終了分"
                                    value={reservationEndMinute}
                                    onChange={(e) => {
                                        handleEndMinuteChange(e.target.value);
                                    }}
                                >
                                    <option value="--">--</option>
                                    {endMinuteOptions.map((min) => (
                                        <option key={min} value={min}>
                                            {min}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="py-[24px] border-b border-lightGray4">
                        <div className="flex items-center justify-start gap-x-[62px]">
                            <div className="w-[175px]">
                                <h2 className="text-[14px] font-bold lg:text-[18px]">利用人数</h2>
                            </div>
                            <div className="flex items-center gap-x-[9px]">
                                <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                    <select title="利用人数" value={participantCount} onChange={(e) => handleParticipantCount(parseInt(e.target.value, 10))} className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] cursor-pointer mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]">
                                        {Array.from({ length: currentRoom?.maxCapacity ?? 0 }, (_, i) => (
                                            <option key={i + 1} value={i + 1}>
                                                {i + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <span>人</span>
                            </div>
                        </div>
                    </div>

                    <div className="pt-[24px]">
                        <h2 className="text-[14px] font-bold lg:text-[18px]">スタジオ基本料金</h2>
                        <div className={`flex items-center gap-2 mt-[16px] ${showPriceRow ? "" : "hidden"}`}>
                            {!estimateIsLoading ? (
                                <>
                                    <p className="font-semibold whitespace-nowrap text-sm lg:text-base lg:w-[220px] lg:mr-[80px]">{estimateData?.rateType === "hourly" ? "通常料金" : estimateData?.packName}</p>
                                    <div className="flex justify-between gap-x-[20px] w-full">
                                        <div>
                                            ¥<span className="text-sm lg:text-base">{estimateData?.amount}</span> / <span className="text-sm lg:text-base">{createReservationTimeString(totalReservationHours, totalReservationMinutes)}</span>
                                        </div>
                                        <div className="flex gap-4 items-center">
                                            {isReservable ? (
                                                <>
                                                    <span className="text-accent text-[16px] font-semibold text-sm lg:text-base">予約可能</span>
                                                    <Image src={reservationIconPaths[0]} width={18} height={18} alt="available" />
                                                </>
                                            ) : (
                                                <>
                                                    <span className="text-accent text-[16px] font-semibold text-sm lg:text-base">予約不可</span>
                                                    <Image src={reservationIconPaths[1]} width={18} height={18} alt="unavailable" />
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <InlineSpinner />
                            )}
                        </div>
                    </div>
                </div>
            </div>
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
