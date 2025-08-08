"use client";

import Image from "next/image";
import React, { Dispatch, SetStateAction, useCallback, useEffect, useMemo, useState } from "react";
import { TimeSlot } from "@/features/reservation/common/availability/types/timeSlot";
import { createReservationTimeString } from "@/features/reservation/common/availability/utils/resultStringFunctions";
import { formatSelectedDate, parseTimeToMinutes, getAvailableTimeSlots, reservationTimeCalculation, reservableJudge, convertDecimalHourToDate, formatDateToExtendedTimeString, findSlotDates, reservableTimeOutputBusinessHours } from "@/features/reservation/common/utils/timeZoneFunctions";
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
import { SlotStatus } from "../types/slotStatus";
import { DismissibleModal } from "@/components/elements/modal/DismissibleModal";
import { Button } from "@/components/elements/button";
import { PhoneButton } from "@/components/elements/button/PhoneButton";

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
    const [isLoadingReservations, setIsLoadingReservations] = useState(true);
    const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
    const [selectedDateFormatted, setSelectedDateFormatted] = useState<string>("");

    const [reservationStartTimeString, setReservationStartTimeString] = useState<string>("");
    const [reservationEndTimeString, setReservationEndTimeString] = useState<string>("");

    const [reservationStartHour, setReservationStartHour] = useState<string>("--");
    const [reservationStartMinutes, setReservationStartMinutes] = useState<string>("--");
    const [reservationEndHour, setReservationEndHour] = useState<string>("--");
    const [reservationEndMinutes, setReservationEndMinutes] = useState<string>("--");

    const [totalReservationHours, setTotalReservationHours] = useState<string>("");
    const [totalReservationMinute, setTotalReservationMinute] = useState<string>("");

    const [operatingHourStartDate, setOperatingHourStartDate] = useState<Date>();
    const [operatingHourEndDate, setOperatingHourEndDate] = useState<Date>();

    // reservationDataに格納する値
    const [reservationStartDateTime, setReservationStartDateTime] = useState<string | undefined>(undefined);
    const [reservationEndDateTime, setReservationEndDateTime] = useState<string | undefined>(undefined);
    const [participantCount, setParticipantCount] = useState<number>(1);

    // 見積もりAPIを格納する変数
    const [estimateData, setEstimateData] = useState<Estimate | undefined>();
    const [estimateIsLoading, setEstimateIsLoading] = useState<boolean>(true);

    // 予約情報の表示可否
    const [reservationResultShow, setReservationResultShow] = useState<boolean>(false);
    const [emptyBlockShow, setEmptyBlockShow] = useState<boolean>(true);
    const [timeGridBlockShow, setTimeGridBlockShow] = useState<boolean>(false);

    // 電話モーダル表示可否
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const estimateDefaultData = {
        amount: 0,
        regularAmount: 0,
        rateType: "hourly",
        packId: null,
        packName: null,
    };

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

    const now = useMemo(() => Date.now(), []);
    const isWithinDelay = useCallback(
        (slotDate: Date) => {
            const diffMs = slotDate.getTime() - now;
            return diffMs >= 0 && diffMs <= (currentStore?.phoneIconDisplayDelayTime ?? 0) * 60 * 1000;
        },
        [now, currentStore?.phoneIconDisplayDelayTime]
    );

    // 時間枠の更新とreservationStartTimeを更新して開始時間、開始分、終了時間、終了分を全て更新する
    const handleTimeSelect = (selectedTime: string) => {
        setTimeSlots((prev) =>
            prev.map((slot) => ({
                ...slot,
                status: slot.time === selectedTime ? (slot.status === "selected" ? "available" : "selected") : slot.status === "selected" ? "available" : slot.status,
            }))
        );

        setReservationStartTimeString(selectedTime);
        setReservationEndTimeString("");

        const [hour, minute] = selectedTime.split(":");
        setReservationStartHour(hour);
        setReservationStartMinutes(minute);
        setReservationEndHour("--");
        setReservationEndMinutes("--");
        setEstimateData(estimateDefaultData);

        setReservationData({
            startTimeOnly: `${hour}:${minute}`,
            rentalAmount: 0,
            endTime: "",
            endTimeOnly: "",
            packId: "",
            packName: "",
            regularAmount: 0,
        });
    };

    // 開始時間のドロップダウンから変更された場合
    const handleStartHourChange = (value: string) => {
        const [hour] = value.split(":");
        setReservationStartTimeString("");
        setReservationStartHour(hour);
        setReservationStartMinutes("--");
        setReservationEndHour("--");
        setReservationEndMinutes("--");
        setEstimateData(estimateDefaultData);

        setReservationData({
            startTimeOnly: "",
            rentalAmount: 0,
            endTime: "",
            endTimeOnly: "",
            packId: "",
            packName: "",
            regularAmount: 0,
        });
    };

    // 開始分のドロップダウンから変更された場合
    const handleStartMinutesChange = (value: string) => {
        setReservationStartMinutes(value);

        const reservationStartTimeString = `${reservationStartHour}:${value}`;

        setReservationStartTimeString(reservationStartTimeString);
        setReservationEndHour("--");
        setReservationEndMinutes("--");
        setEstimateData(estimateDefaultData);

        if (value === "--") {
            setReservationData({
                startTimeOnly: "",
                rentalAmount: 0,
                endTime: "",
                endTimeOnly: "",
                packId: "",
                packName: "",
                regularAmount: 0,
            });
        } else {
            setReservationData({
                startTimeOnly: reservationStartTimeString,
            });
        }
    };

    // 終了時間のドロップダウンから変更された場合
    const handleEndHourChange = (value: string) => {
        setReservationEndHour(value);
        setReservationEndMinutes("--");

        setReservationData({
            rentalAmount: 0,
            endTime: "",
            endTimeOnly: "",
            packId: "",
            packName: "",
            regularAmount: 0,
        });
        setEstimateData(estimateDefaultData);
    };

    // 終了分のドロップダウンから変更された場合
    const handleEndMinutesChange = (value: string) => {
        setReservationEndMinutes(value);

        if (value === "--") {
            setReservationData({
                rentalAmount: 0,
                endTime: "",
                endTimeOnly: "",
                packId: "",
                packName: "",
                regularAmount: 0,
            });
        } else {
            setReservationData({
                endTimeOnly: `${reservationEndHour}:${value}`,
            });
        }
    };

    useEffect(() => {
        const weekDay = getWeekdayEn(selectedDate) as DayKey;
        const dailyHour = currentRoom?.operatingHours[weekDay];

        if (!dailyHour) {
            console.warn(`operatingHours に ${weekDay} の定義がありません`);
            return;
        }

        const { startTime, endTime } = dailyHour;
        const result = convertDecimalHourToDate(startTime, endTime, selectedDate);

        setOperatingHourStartDate(result.businessStartDate);
        setOperatingHourEndDate(result.businessEndDate);
    }, [currentRoom, selectedDate]);

    // 終了時間セット
    useEffect(() => {
        if (reservationEndHour !== "--" && reservationEndMinutes !== "--") {
            setReservationEndTimeString(`${reservationEndHour}:${reservationEndMinutes}`);
        } else {
            setReservationEndTimeString("");
        }
    }, [reservationEndHour, reservationEndMinutes]);

    // 予約終了分入力を監視し、有効な値が入った場合は予約結果を表示する
    useEffect(() => {
        if (reservationEndMinutes === "--") {
            setReservationResultShow(false);
            setEstimateIsLoading(true);
        } else {
            setReservationResultShow(true);
        }
    }, [reservationEndMinutes]);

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
                } catch (error) {
                    console.error("予約情報の取得に失敗しました:", error);
                    setReservations([]);
                } finally {
                    setIsLoadingReservations(false);
                }
            }
        };

        fetchReservations();
        setSelectedDateFormatted(formatSelectedDate(selectedDate));

        setReservationStartTimeString("");
        setReservationStartHour("--");
        setReservationStartMinutes("--");
        setReservationEndTimeString("");
        setReservationEndHour("--");
        setReservationEndMinutes("--");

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

        // 店舗の営業時間のみで算出した予約枠
        const businessHoursReservableSlots = reservableTimeOutputBusinessHours(operatingHourStartDate, operatingHourEndDate, currentRoom.availableStartMinute ?? "00");

        // 実際に予約可能な時間枠
        const reservableSlots = getAvailableTimeSlots(operatingHourStartDate, operatingHourEndDate, reservations, currentRoom.availableStartMinute ?? "00");

        const isToday = () => {
            const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
            return ymd(new Date()) === selectedDate;
        };

        const currentTime = new Date();

        setTimeSlots(
            businessHoursReservableSlots
                .filter((time) => time >= operatingHourStartDate && time <= operatingHourEndDate && (!isToday || time >= currentTime))
                .map((time): TimeSlot => {
                    const isReservable = reservableSlots.some((slot) => slot.getTime() === time.getTime());
                    const shouldShowTel = currentStore?.isShowPhoneIcon && isReservable && isWithinDelay(time);
                    const status: SlotStatus = !isReservable ? "unavailable" : shouldShowTel ? "tel" : "available";

                    return {
                        time: formatDateToExtendedTimeString(time, selectedDate),
                        status,
                        date: time,
                    };
                })
        );
    }, [currentRoom, operatingHourStartDate, operatingHourEndDate, reservations, selectedDate]);

    // 最終的な予約時間を求める
    useEffect(() => {
        if (reservationStartHour !== "--" && reservationStartMinutes !== "--" && reservationEndHour !== "--" && reservationEndMinutes !== "--") {
            const { hours, minutes } = reservationTimeCalculation(reservationStartHour, reservationStartMinutes, reservationEndHour, reservationEndMinutes);
            setTotalReservationHours(hours);
            setTotalReservationMinute(minutes);
        } else {
            setTotalReservationHours("");
            setTotalReservationMinute("");
        }

        const reservableResult = reservableJudge(reservationStartHour, reservationStartMinutes, reservationEndHour, reservationEndMinutes, timeSlots);
        setIsReservable(reservableResult);
    }, [reservationStartHour, reservationStartMinutes, reservationEndHour, reservationEndMinutes, currentRoom?.baseHourlyRate]);

    // セレクトボタンから作動する
    useEffect(() => {
        setTimeSlots((prev) =>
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
        const reservationStartTime = findSlotDates(reservationStartTimeString, timeSlots);
        const reservationEndTime = findSlotDates(reservationEndTimeString, timeSlots);

        if (reservationStartTime) {
            setReservationStartDateTime(toPgTimestamp(reservationStartTime));
        } else {
            setReservationStartDateTime("");
        }

        if (reservationEndTime) {
            setReservationEndDateTime(toPgTimestamp(reservationEndTime));
        } else {
            setReservationEndDateTime("");
        }
    }, [reservationStartTimeString, reservationEndTimeString, timeSlots]);

    // 選択された予約の開始時刻、終了時間、人数、計算した金額をreservationDataに格納する
    useEffect(() => {
        if (!reservationStartDateTime || !reservationEndDateTime) return;

        const createEstimate = async () => {
            const estimateRequestBody = {
                storeId: currentStore!.id,
                roomId: currentRoom!.id,
                startTime: reservationStartDateTime,
                endTime: reservationEndDateTime,
                participantCount: participantCount,
            };

            try {
                const data = await postEstimate(estimateRequestBody);

                if (data) {
                    setEstimateData(data);
                }
            } catch (error) {
                console.error("見積もり情報の取得に失敗しました:", error);
            } finally {
                setEstimateIsLoading(false);
            }
        };

        createEstimate();

        setReservationData({
            startTime: reservationStartDateTime,
            endTime: reservationEndDateTime,
            participantCount: participantCount,
        });
    }, [reservationStartDateTime, reservationEndDateTime, participantCount]);

    // 見積もりAPIから取得した合計金額を予約情報に入れる
    useEffect(() => {
        if (!estimateData) {
            return;
        }

        setReservationData({
            regularAmount: estimateData?.regularAmount,
            rentalAmount: estimateData?.amount,
            packName: estimateData?.packName,
            packId: estimateData?.packId,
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
                        <p className="mt-2 text-center">読み込み中...</p>
                    ) : timeSlots && timeSlots.length > 0 ? (
                        <div className="time-grid grid grid-cols-7 gap-1 mt-2 mini:grid-cols-5 lg:gap-2 lg:mt-4">
                            {timeSlots.slice(0, -1).map(({ time, status, date }) => {
                                const onSlotClick = status === "tel" ? () => setIsModalOpen(true) : () => handleTimeSelect(time);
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
                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
                                    title="開始時間"
                                    value={reservationStartHour}
                                    onChange={(e) => {
                                        const selectedHour = e.target.value;
                                        const fullTime = `${selectedHour}:00`;
                                        handleStartHourChange(fullTime);
                                    }}
                                >
                                    <option value="">--</option>
                                    {[
                                        ...new Set(
                                            timeSlots
                                                .slice(0, -1)
                                                .filter(({ date, status }) => status !== "unavailable" && !isWithinDelay(date))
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

                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
                                    title="開始分"
                                    value={reservationStartMinutes}
                                    onChange={(e) => {
                                        handleStartMinutesChange(e.target.value);
                                    }}
                                >
                                    {reservationStartHour === "--" ? (
                                        <option value="--">--</option>
                                    ) : (
                                        <>
                                            <option value="--">--</option>
                                            {[...new Set(timeSlots.filter(({ time, status, date }) => status !== "unavailable" && time.split(":")[0] === reservationStartHour && !isWithinDelay(date)).map(({ time }) => time.split(":")[1]))]
                                                .sort((a, b) => parseInt(a) - parseInt(b))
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

                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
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
                                            {[
                                                ...new Set(
                                                    timeSlots
                                                        .filter(({ time }) => {
                                                            // まず、開始時刻が確定している場合にのみ比較する
                                                            if (reservationStartTimeString === "--") return false;
                                                            // 終了候補の time（"HH:mm"）を分単位に変換
                                                            const candidate = parseTimeToMinutes(time);
                                                            // 開始時刻（reservationStartTimeは "HH:mm" 形式になっていると仮定）も分単位に変換
                                                            const start = parseTimeToMinutes(reservationStartTimeString);
                                                            // 終了候補は開始より厳密に大きいものだけを採用する
                                                            return candidate > start;
                                                        })
                                                        .map(({ time }) => time.split(":")[0])
                                                ),
                                            ]
                                                .sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
                                                .map((hour) => (
                                                    <option key={hour} value={hour}>
                                                        {hour}
                                                    </option>
                                                ))}
                                        </>
                                    )}
                                </select>
                            </div>

                            <span>：</span>

                            <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                <select
                                    className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]"
                                    title="終了分"
                                    value={reservationEndMinutes}
                                    onChange={(e) => {
                                        handleEndMinutesChange(e.target.value);
                                    }}
                                >
                                    {reservationEndHour === "--" ? (
                                        <option value="--">--</option>
                                    ) : (
                                        <>
                                            <option value="--">--</option>
                                            {reservationEndHour === reservationStartHour && reservationStartMinutes !== "--"
                                                ? [
                                                      ...new Set(
                                                          timeSlots
                                                              .filter(({ time }) => {
                                                                  const [hour, minute] = time.split(":");
                                                                  if (hour !== reservationEndHour) return false;
                                                                  return parseInt(minute, 10) > parseInt(reservationStartMinutes, 10);
                                                              })
                                                              .map(({ time }) => time.split(":")[1])
                                                      ),
                                                  ]
                                                      .sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
                                                      .map((minute) => (
                                                          <option key={minute} value={minute}>
                                                              {minute}
                                                          </option>
                                                      ))
                                                : [...new Set(timeSlots.filter(({ time }) => time.split(":")[0] === reservationEndHour).map(({ time }) => time.split(":")[1]))]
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
                        </div>
                    </div>

                    <div className="py-[24px] border-b border-lightGray4">
                        <div className="flex items-center justify-start gap-x-[62px]">
                            <div className="w-[175px]">
                                <h2 className="text-[14px] font-bold lg:text-[18px]">利用人数</h2>
                            </div>
                            <div className="flex items-center gap-x-[9px]">
                                <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                    <select title="利用人数" value={participantCount} onChange={(e) => setParticipantCount(parseInt(e.target.value, 10))} className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:px-[16.5px] lg:w-[70px] lg:text-[16px]">
                                        {Array.from({ length: 99 }, (_, i) => (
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
                        <div className={`flex items-center gap-2 mt-[16px] ${reservationResultShow ? "" : "hidden"}`}>
                            {!estimateIsLoading ? (
                                <>
                                    <p className="font-semibold whitespace-nowrap text-sm lg:text-base lg:w-[220px] lg:mr-[80px]">{estimateData?.rateType === "hourly" ? "通常料金" : estimateData?.packName}</p>
                                    <div className="flex justify-between gap-x-[20px] w-full">
                                        <div>
                                            ¥<span className="text-sm lg:text-base">{estimateData?.amount}</span> / <span className="text-sm lg:text-base">{createReservationTimeString(totalReservationHours, totalReservationMinute)}</span>
                                        </div>
                                        <div className="flex gap-4 items-center">
                                            {isReservable ? (
                                                <>
                                                    <span className="text-accent text-[16px] font-semibold text-sm lg:text-base">予約可能</span>
                                                    <Image src={reservationIconPaths[2]} width={18} height={18} alt="available" />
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
                                <p>見積もり取得中...</p>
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
                            <PhoneButton phoneNumber="0120444444" />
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
