"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, ChangeEvent, useMemo } from "react";
import { StudioInstrument } from "../types/studioInstrument";
import { groupInstrumentsByCategory } from "../utils/optionFunctions";
import { Option } from "@/features/reservation/options/types/option";
import { useReservation } from "../../contexts/ReservationContext";
import { consumptionTax } from "@/app/constants/taxRate";
import { getDate, getMonth, getWeekday } from "@/utils/dateUtils";

type InstrumentSelection = {
    checked: boolean;
    quantity: number;
};

export const ReservationOptionsList = () => {
    const { reservationData, setReservationData } = useReservation();
    const { studioId } = useParams();
    const [loading, setLoading] = useState(true);
    const [studioInstrument, setStudioInstruments] = useState<StudioInstrument[]>([]);

    // 各機材の選択状態を管理
    const [selectedInstruments, setSelectedInstruments] = useState<Record<number, InstrumentSelection>>({});

    useEffect(() => {
        if (studioId && typeof studioId === "string") {
            const fetchStudioInstruments = async () => {
                setLoading(true);
                try {
                    const response = await fetch(`/api/studioInstruments/${studioId}/reservationOptions`);
                    if (!response.ok) {
                        throw new Error(`Failed to fetch Instruments: ${response.status}`);
                    }
                    const data: StudioInstrument[] | null = await response.json();
                    if (data !== null && data !== undefined) {
                        setStudioInstruments(data);
                        console.log("fetchしたスタジオ機材データの中身:", data);
                    } else {
                        console.log("No data returned from API");
                    }
                } catch (error: any) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                } finally {
                    setLoading(false);
                }
            };

            fetchStudioInstruments();
        }
    }, [studioId]);

    // カテゴリごとにグループ化
    const instrumentsByCategory = useMemo(() => groupInstrumentsByCategory(studioInstrument), [studioInstrument]);

    // チェックボックス変更時のハンドラー
    const handleCheckboxChange = (instrumentId: number) => {
        setSelectedInstruments((prev) => {
            const current = prev[instrumentId];
            // チェックが入っていなければチェックを入れ、数量は1に初期化
            if (!current || !current.checked) {
                return {
                    ...prev,
                    [instrumentId]: { checked: true, quantity: 1 },
                };
            } else {
                // すでにチェック済みならチェックを外し、状態をクリア
                return {
                    ...prev,
                    [instrumentId]: { checked: false, quantity: 0 },
                };
            }
        });
    };

    // 数量を増やす
    const handleIncrement = (instrument: StudioInstrument) => {
        setSelectedInstruments((prev) => {
            const current = prev[instrument.id];
            if (current && current.checked) {
                const newQty = current.quantity + 1;
                if (newQty > instrument.availableForLoan) {
                    alert("貸出可能数を超えることはできません");
                    return prev;
                }
                return {
                    ...prev,
                    [instrument.id]: { ...current, quantity: newQty },
                };
            }
            return prev;
        });
    };

    // 数量を減らす
    const handleDecrement = (instrument: StudioInstrument) => {
        setSelectedInstruments((prev) => {
            const current = prev[instrument.id];
            if (current && current.checked) {
                if (current.quantity === 1) {
                    alert("貸出数は1以下にできません");
                    return prev;
                }
                return {
                    ...prev,
                    [instrument.id]: {
                        ...current,
                        quantity: current.quantity - 1,
                    },
                };
            }
            return prev;
        });
    };

    // 数量入力の直接編集
    const handleQuantityChange = (e: ChangeEvent<HTMLInputElement>, instrument: StudioInstrument) => {
        const value = Number(e.target.value);
        if (isNaN(value)) return; // 数値以外は無視（type="number" でも安全策）

        // 1未満の場合はアラート表示し、状態更新を行わない
        if (value < 1) {
            alert("貸出数は1以下にできません");
            return;
        }

        // instrument.availableForLoan を超えた場合も同様にアラート表示
        if (value > instrument.availableForLoan) {
            alert("貸出可能数を超えることはできません");
            return;
        }

        // 条件に合致していれば、状態を更新
        setSelectedInstruments((prev) => {
            const current = prev[instrument.id] || {
                checked: false,
                quantity: 0,
            };
            return {
                ...prev,
                [instrument.id]: { ...current, quantity: value, checked: true },
            };
        });
    };

    // 合計金額を計算
    const optionTotalAmount = useMemo(() => {
        return Object.entries(selectedInstruments)
            .filter(([, selection]) => selection.checked)
            .reduce((sum, [id, selection]) => {
                const instrument = studioInstrument.find((inst) => inst.id === Number(id));
                return instrument ? sum + instrument.pricePerHour * selection.quantity : sum;
            }, 0);
    }, [selectedInstruments, studioInstrument]);

    // スタジオ料金 + オプション料金の税別合計
    const amountExcludingTax = useMemo(() => {
        return reservationData.baseTotalAmount + optionTotalAmount;
    }, [optionTotalAmount, reservationData.baseTotalAmount]);

    // 消費税額を計算
    const consumptionTaxAmount = useMemo(() => {
        return amountExcludingTax * consumptionTax;
    }, [amountExcludingTax]);

    // 税込み合計
    const resultAmount = useMemo(() => {
        return amountExcludingTax + consumptionTaxAmount;
    }, [amountExcludingTax, consumptionTaxAmount]);

    useEffect(() => {
        const updatedOptions: Option[] = Object.entries(selectedInstruments)
            .filter(([, selection]) => selection.checked)
            .map(([id, selection]) => {
                const instrument = studioInstrument.find((inst) => inst.id === Number(id));
                return instrument
                    ? {
                          name: instrument.name,
                          amount: instrument.pricePerHour * selection.quantity,
                          count: selection.quantity,
                      }
                    : null;
            })
            .filter((option): option is Option => option !== null);

        console.log("オプション機材変更を検知", updatedOptions);
        setReservationData({
            options: updatedOptions,
        });
    }, [selectedInstruments, optionTotalAmount, amountExcludingTax, consumptionTaxAmount, resultAmount]);

    useEffect(() => {
        setReservationData({
            optionTotalAmount: optionTotalAmount,
            amountExcludingTax: amountExcludingTax,
            consumptionTaxAmount: consumptionTaxAmount,
            resultAmount: resultAmount,
        });
    }, [optionTotalAmount, amountExcludingTax, consumptionTaxAmount, resultAmount]);

    if (loading) return <p>Loading...</p>;

    return (
        <>
            {Object.keys(instrumentsByCategory).map((category) => (
                <details key={category} className="js-details">
                    <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">
                        {category}
                    </summary>
                    <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                        {instrumentsByCategory[category].map((instrument: StudioInstrument) => {
                            const selection = selectedInstruments[instrument.id] || { checked: false, quantity: 0 };
                            const isDisabled = instrument.availableForLoan === 0;

                            return (
                                <div key={instrument.id} className={`flex flex-col gap-y-2 items-center space-x-2 mb-2 p-2 rounded ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}>
                                    {/* チェックボックスと機材名 */}
                                    <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer flex items-center space-x-1">
                                        <input
                                            type="checkbox"
                                            checked={selection.checked}
                                            onChange={() => handleCheckboxChange(instrument.id)}
                                            className="res-info-form__option-checkbox-input h-4 w-4 text-blue-600 border-gray-300 rounded"
                                            disabled={isDisabled} // 貸出不可の場合は押せない
                                        />
                                        <span>{instrument.name}</span>
                                    </div>

                                    {/* チェックされている場合のみ数量と料金を表示 */}
                                    {selection.checked && !isDisabled && (
                                        <div className="flex items-center gap-5">
                                            {/* マイナスボタン */}
                                            <button
                                                type="button"
                                                onClick={() => handleDecrement(instrument)}
                                                className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"
                                            >
                                                -
                                            </button>

                                            {/* 数量入力 */}
                                            <input type="number" value={selection.quantity} onChange={(e) => handleQuantityChange(e, instrument)} min={1} max={instrument.availableForLoan} disabled={!selection.checked} className="w-10 text-center border border-gray-300 rounded focus:outline-none appearance-none" />

                                            {/* プラスボタン */}
                                            <button
                                                type="button"
                                                onClick={() => handleIncrement(instrument)}
                                                className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"
                                            >
                                                +
                                            </button>
                                        </div>
                                    )}

                                    {/* 料金表示 */}
                                    <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                        <span className="text-xs font-semibold">
                                            <span className="text-sm">¥{instrument.pricePerHour}</span>
                                            /1時間
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </details>
            ))}

            <div className="p-2 mt-[60px] bg-lightGray4 rounded lg:mt-[80px]">
                <div className="flex flex-col p-[14px] gap-y-4 bg-white rounded">
                    <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                        <p className="text-[11px] font-light text-darkGray2">利用日時</p>
                        <p className="mt-1 text-[16px] font-semibold text-accent">
                            {getMonth(reservationData.selectedDate)}/{getDate(reservationData.selectedDate)}({getWeekday(reservationData.selectedDate)}) {reservationData.reservationStartTime} 〜{reservationData.reservationEndTime}
                        </p>
                    </div>
                    <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                        <div className="flex justify-between gap-x-5">
                            <p className="text-[12px] font-semibold text-darkGray2">スタジオ料金 {reservationData.numberOfPeoPle}名</p>
                            <p className="text-[16px] font-semibold">¥{reservationData.baseTotalAmount}</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                        <div className="flex justify-between gap-x-5">
                            <p className="text-[12px] font-semibold text-darkGray2">オプション料金</p>
                            <p className="text-[16px] font-semibold">¥{optionTotalAmount}</p>
                        </div>
                        <div>
                            {Object.entries(selectedInstruments)
                                .filter(([, selection]) => selection.checked)
                                .map(([id, selection]) => {
                                    const instrument = studioInstrument.find((inst) => inst.id === Number(id));
                                    if (!instrument) return null;
                                    return (
                                        <div key={id} className="flex justify-between items-center border-b border-gray-200 py-2">
                                            <div className="flex justify-between gap-x-2">
                                                <div className="text-[12px] font-light">{instrument.name}</div>
                                                <div className="flex justify-between gap-x-5 w-[92px] flex-shrink-0">
                                                    <div className="whitespace-nowrap text-[12px] font-light">{selection.quantity}個</div>
                                                    <div className="text-[12px] font-light font-semibold">¥{instrument.pricePerHour * selection.quantity}</div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                        </div>
                    </div>
                    <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                        <div className="flex justify-between gap-x-5">
                            <p className="text-[12px] font-semibold text-darkGray2">税別</p>
                            <p className="text-[16px] font-semibold">¥{amountExcludingTax}</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                        <div className="flex justify-between gap-x-5">
                            <p className="text-[12px] font-semibold text-darkGray2">消費税</p>
                            <p className="text-[16px] font-semibold">¥{consumptionTaxAmount}</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-y-1">
                        <div className="flex justify-between gap-x-5">
                            <p className="sum text-[12px] font-semibold text-darkGray2 lg:text-[18px]">合計金額</p>
                            <p className="sum text-[16px] font-semibold lg:text-[18px]">¥{resultAmount}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
