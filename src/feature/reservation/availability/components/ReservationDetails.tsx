"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import React, { Dispatch, SetStateAction, useEffect, useState } from "react";
import { fetchReservationTime, formatSelectedDate, getAvailableTimeSlots, parseTimeToMinutes, reservableJudge, reservableTimeOutputBusinessHours, reservationTimeCalculation, totalAmountCalculation } from "../utils/timeZoneFunctions";
import { ReservationUnavailableTimes } from "../types/reservationUnavailableTimes";
import { useStudio } from "@/contexts/StudioContext";
import { createReservationTimeString, createReservationTotalAmountString } from "../utils/resultStringFunctions";
import { TimeSlot } from "../types/timeSlot";

type ReservationDetailsProps = {
    selectedDate: string;
    reservationStartTime: string;
    setReservationStartTime: Dispatch<SetStateAction<string>>;
    setReservationEndTime: Dispatch<SetStateAction<string>>;
    numberOfPeoPle: number;
    setNumberOfPeoPle: Dispatch<SetStateAction<number>>;
    totalAmount: number;
    setTotalAmount: Dispatch<SetStateAction<number>>;
};

export const ReservationDetails = ({ selectedDate, reservationStartTime, setReservationStartTime, setReservationEndTime, numberOfPeoPle, setNumberOfPeoPle, totalAmount, setTotalAmount }: ReservationDetailsProps) => {
    const params = useParams();
    const { studioId } = params;
    const { currentStudio } = useStudio();

    const [reservations, setReservations] = useState<ReservationUnavailableTimes[]>([]);
    const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
    const [selectedDateFormatted, setSelectedDateFormatted] = useState<string>("");

    const [reservationStartHour, setReservationStartHour] = useState<string>("--");
    const [reservationStartMinutes, setReservationStartMinutes] = useState<string>("--");
    const [reservationEndHour, setReservationEndHour] = useState<string>("--");
    const [reservationEndMinutes, setReservationEndMinutes] = useState<string>("--");

    const [totalReservationHours, setTotalReservationHours] = useState<string>("");
    const [totalReservationMinute, setTotalReservationMinute] = useState<string>("");

    const getStatusIcon = (status: "available" | "unavailable" | "selected") => {
        switch (status) {
            case "available":
                return "/reservation/reservation-slot-reservation-possible.png";
            case "unavailable":
                return "/reservation/reservation-slot-reservation-not-possible.png";
            case "selected":
                return "/reservation/reservation-slot-check.png";
            default:
                return "";
        }
    };

    // 時間枠の更新とreservationStartTimeを更新して開始時間、開始分、終了時間、終了分を全て更新する
    const handleTimeSelect = (selectedTime: string) => {
        console.log("時間がクリックされました。", selectedTime);

        setTimeSlots((prev) =>
            prev.map((slot) => ({
                ...slot,
                status: slot.time === selectedTime ? (slot.status === "selected" ? "available" : "selected") : slot.status === "selected" ? "available" : slot.status,
            }))
        );

        setReservationStartTime(selectedTime);
        const [hour, minute] = selectedTime.split(":");
        setReservationStartHour(hour);
        setReservationStartMinutes(minute);
        setReservationEndHour("--");
        setReservationEndMinutes("--");
    };

    // 開始時間の select の変更時（ドロップダウンから変更された場合）
    const handleStartHourChange = (value: string) => {
        const [hour] = value.split(":");
        setReservationStartTime("");
        setReservationStartHour(hour);
        setReservationStartMinutes("--");
        setReservationEndHour("--");
        setReservationEndMinutes("--");
    };

    // 開始分の select 変更時
    const handleStartMinutesChange = (value: string) => {
        setReservationStartMinutes(value);

        const reservationStartTime = `${reservationStartHour}:${value}`;

        setReservationStartTime(reservationStartTime);
        setReservationEndHour("--");
        setReservationEndMinutes("--");
    };

    // 終了時間・終了分のハンドラー
    const handleEndHourChange = (value: string) => {
        setReservationEndHour(value);
        setReservationEndMinutes("--");
    };

    const handleEndMinutesChange = (value: string) => {
        setReservationEndMinutes(value);
    };

    // 手動でsetReservationEndTimeをセットする
    useEffect(() => {
        setReservationEndTime(`${reservationEndHour}:${reservationEndMinutes}`);
    }, [reservationEndHour, reservationEndMinutes]);

    // 予約終了分入力を監視し、有効な値が入った場合は予約結果を表示する
    useEffect(() => {
        const reservationResult = document.querySelector(".reservation-result");

        if (!(reservationEndMinutes === "--")) {
            reservationResult?.classList.remove("display-none");
        } else {
            reservationResult?.classList.add("display-none");
        }
    }, [reservationEndMinutes]);

    // 日付が選択された場合の予約情報取得
    useEffect(() => {
        if (!selectedDate) return;

        const fetchReservations = async () => {
            if (studioId && typeof studioId === "string") {
                try {
                    const data = await fetchReservationTime(studioId, selectedDate);
                    if (data) {
                        setReservations(data);
                    }
                } catch (error) {
                    console.error("予約情報の取得に失敗しました:", error);
                }
            }
        };

        fetchReservations();
        setSelectedDateFormatted(formatSelectedDate(selectedDate));

        setReservationStartTime("--:--");
        setReservationEndTime("--:--");
        setReservationStartHour("--");
        setReservationStartMinutes("--");
        setReservationEndHour("--");
        setReservationEndMinutes("--");

        const emptyBlock = document.querySelector(".empty-block");
        const timeGridBlock = document.querySelector(".time-details");
        emptyBlock?.classList.add("display-none");
        timeGridBlock?.classList.remove("display-none");
    }, [selectedDate, studioId]);

    // 今日の日付がクリックされ、経過した時間は表示しない
    useEffect(() => {
        if (!currentStudio) return;

        const businessHoursReservableSlots = reservableTimeOutputBusinessHours(currentStudio.businessStartTime ?? "00:00", currentStudio.businessEndTime ?? "23:59", currentStudio.reservationTimeUnit ?? "hour").map((timeSlot) => timeSlot.toLocaleTimeString("ja-JP", { hour12: false, hour: "2-digit", minute: "2-digit" }));

        const businessEndTimeFull = currentStudio.businessEndTime || "23:59";
        const businessEndTimeParts = businessEndTimeFull.split(":");
        const businessEndTimeFormatted = `${businessEndTimeParts[0]}:${businessEndTimeParts[1]}`;

        if (businessHoursReservableSlots.length > 0) {
            const lastSlot = businessHoursReservableSlots[businessHoursReservableSlots.length - 1];
            if (parseTimeToMinutes(lastSlot) < parseTimeToMinutes(businessEndTimeFormatted)) {
                if (!businessHoursReservableSlots.includes(businessEndTimeFormatted)) {
                    businessHoursReservableSlots.push(businessEndTimeFormatted);
                }
            }
        }

        const reservableSlots = getAvailableTimeSlots(currentStudio.businessStartTime ?? "00:00:00", currentStudio.businessEndTime ?? "23:59:59", reservations, currentStudio.reservationTimeUnit ?? "hour");

        const today = new Date().toISOString().split("T")[0];
        const isToday = selectedDate === today;
        const currentTime = new Date().toLocaleTimeString("ja-JP", { hour12: false, hour: "2-digit", minute: "2-digit" });

        setTimeSlots(
            businessHoursReservableSlots
                .filter((time) => !isToday || time >= currentTime)
                .map((time) => ({
                    time,
                    status: reservableSlots.includes(time) ? "available" : "unavailable",
                }))
        );
    }, [currentStudio, reservations, selectedDate]);

    // 最終的な予約時間を求める
    useEffect(() => {
        console.log("開始:", reservationStartHour, reservationStartMinutes, "終了:", reservationEndHour, reservationEndMinutes);
        if (reservationStartHour !== "--" && reservationStartMinutes !== "--" && reservationEndHour !== "--" && reservationEndMinutes !== "--") {
            const { hours, minutes, totalMinutes } = reservationTimeCalculation(reservationStartHour, reservationStartMinutes, reservationEndHour, reservationEndMinutes);
            setTotalReservationHours(hours);
            setTotalReservationMinute(minutes);

            const totalAmount = totalAmountCalculation(totalMinutes, currentStudio?.amount ?? 0);
            setTotalAmount(totalAmount);
        } else {
            setTotalReservationHours("--:--");
            setTotalReservationMinute("--:--");
        }
    }, [reservationStartHour, reservationStartMinutes, reservationEndHour, reservationEndMinutes]);

    // セレクトボタンから作動
    useEffect(() => {
        setTimeSlots((prev) =>
            prev.map((slot) => {
                if (slot.status === "selected" && slot.time !== reservationStartTime) {
                    return { ...slot, status: "available" };
                }
                if (slot.time === reservationStartTime && slot.status !== "selected") {
                    return { ...slot, status: "selected" };
                }
                return slot;
            })
        );
    }, [reservationStartTime]);

    return (
        <div className="time-selection">
            <div className="empty-block h-fit mt-10">
                <div className="w-full mx-auto max-w-[400px] py-10 px-6 border border-dashed border-[#3C5ADA] text-center text-2xl font-semibold">日付を選択してください</div>
            </div>

            <div className="time-details display-none">
                <div className="time-details__item mt-10">
                    <h2 className="text-lg font-bold">時間帯</h2>
                    <div className="time-grid grid grid-cols-7 gap-2">
                        {timeSlots.slice(0, -1).map(({ time, status }) => (
                            <button
                                key={time}
                                onClick={() => handleTimeSelect(time)}
                                disabled={status === "unavailable"}
                                className={`
                                text-center border border-gray-300 rounded-sm px-1 py-6 text-sm
                                hover:bg-gray-100 transition-colors duration-200
                                ${status === "unavailable" ? "cursor-not-allowed" : ""}
                                ${status === "selected" ? "bg-blue-500 text-white border-blue-500 pointer-events-none" : "hover:bg-gray-100"}
                            `}
                            >
                                <span className="text-sm">{time}</span>
                                <Image src={getStatusIcon(status)} alt={status} width={20} height={20} className="w-6 h-6 mt-2 mx-auto object-contain" />
                            </button>
                        ))}
                    </div>
                </div>
                <div className="time-details__item mt-10">
                    <h2 className="text-lg font-bold">予約時間</h2>
                    <div>{selectedDateFormatted}</div>
                    <div className="flex items-center gap-2">
                        {/* スタート時間 */}
                        <select
                            title="開始時間"
                            value={reservationStartHour}
                            onChange={(e) => {
                                const selectedHour = e.target.value;
                                const fullTime = `${selectedHour}:00`;
                                handleStartHourChange(fullTime);
                            }}
                        >
                            <option value="">--</option>
                            {[...new Set(timeSlots.filter((slot) => slot.status !== "unavailable").map(({ time }) => time.split(":")[0]))].map((hour) => (
                                <option key={hour} value={hour}>
                                    {hour}
                                </option>
                            ))}
                        </select>
                        :{/* スタート分 */}
                        <select title="開始分" value={reservationStartMinutes} onChange={(e) => handleStartMinutesChange(e.target.value)}>
                            {reservationStartHour === "--" ? (
                                <option value="--">--</option>
                            ) : (
                                <>
                                    <option value="--">--</option>
                                    {[...new Set(timeSlots.filter((slot) => slot.status !== "unavailable" && slot.time.split(":")[0] === reservationStartHour).map(({ time }) => time.split(":")[1]))]
                                        .sort((a, b) => parseInt(a) - parseInt(b))
                                        .map((minute) => (
                                            <option key={minute} value={minute}>
                                                {minute}
                                            </option>
                                        ))}
                                </>
                            )}
                        </select>
                        ～{/* エンド時間 */}
                        <select
                            title="終了時間"
                            value={reservationEndHour}
                            onChange={(e) => {
                                handleEndHourChange(e.target.value);
                            }}
                        >
                            {reservationStartTime === "" ? (
                                <option value="--">--</option>
                            ) : (
                                <>
                                    <option value="--">--</option>
                                    {[
                                        ...new Set(
                                            timeSlots
                                                .filter(({ time }) => {
                                                    // まず、開始時刻が確定している場合にのみ比較する
                                                    if (reservationStartTime === "--") return false;
                                                    // 終了候補の time（"HH:mm"）を分単位に変換
                                                    const candidate = parseTimeToMinutes(time);
                                                    // 開始時刻（reservationStartTimeは "HH:mm" 形式になっていると仮定）も分単位に変換
                                                    const start = parseTimeToMinutes(reservationStartTime);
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
                        :{/* エンド分 */}
                        <select title="終了分" value={reservationEndMinutes} onChange={(e) => handleEndMinutesChange(e.target.value)}>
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
                <div className="time-details__item mt-10">
                    <h2 className="text-lg font-bold">利用人数</h2>
                    <div>
                        <select title="利用人数" value={numberOfPeoPle} onChange={(e) => setNumberOfPeoPle(parseInt(e.target.value, 10))}>
                            {Array.from({ length: 20 }, (_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {i + 1}
                                </option>
                            ))}
                        </select>
                        人
                    </div>
                </div>
                <div className="time-details__item mt-10">
                    <h2 className="text-lg font-bold">スタジオ基本料金</h2>
                    <div className="flex justify-start gap-x-20">
                        <div>通常料金</div>
                        <div className="reservation-result flex justify-start gap-x-20 display-none">
                            <div>
                                ¥{createReservationTotalAmountString(totalAmount)} / <span>{createReservationTimeString(totalReservationHours, totalReservationMinute)}</span>
                            </div>
                            {reservableJudge(reservationStartHour, reservationStartMinutes, reservationEndHour, reservationEndMinutes, timeSlots) ? (
                                <div>
                                    <span>予約不可</span>
                                    <Image src="/reservation/reservation-slot-reservation-not-possible.png" width={18} height={18} alt="unavailable" />
                                </div>
                            ) : (
                                <div>
                                    <span>予約可能</span>
                                    <Image src="/reservation/reservation-slot-reservation-possible.png" width={18} height={18} alt="available" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
