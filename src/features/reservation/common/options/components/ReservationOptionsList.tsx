"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, ChangeEvent, useMemo } from "react";
import { useReservation } from "../../contexts/ReservationContext";
import { getDate, getMonth, getWeekday } from "@/utils/dateUtils";
import { consumptionTax } from "@/constants/taxRate";
import { ResultRecordCommon } from "@/components/elements/reservation/ResultRecordCommon";
import { ResultRecordOptionItemOptionsPage } from "./ResultRecordOptionItem";
import { groupInstrumentsByCategory } from "../utils/optionFunctions";
import { ReservationOption } from "../types/reservationOption";
import { StoreInstrument } from "../types/storeInstrument";
import { InstrumentSelection } from "../types/instrumentSelection";
import { buildQueryString } from "@/utils/buildQueryString";

export const ReservationOptionsList = () => {
    const { reservationData, setReservationData } = useReservation();
    const { storeId } = useParams();
    const [roomInstruments, setStoreInstruments] = useState<StoreInstrument[]>([]);
    const [selectedInstruments, setSelectedInstruments] = useState<Record<string, InstrumentSelection>>({});

    const initialQueryParams = {
        fields: ["id", "equipmentName", "equipmentCategory", "rentalFee", "stockQuantity", "inUseCount"],
    };

    const qs = buildQueryString(initialQueryParams);

    useEffect(() => {
        if (storeId && typeof storeId === "string") {
            const fetchStoreInstruments = async () => {
                try {
                    const response = await fetch(`/api/stores/${storeId}/equipments?${qs}`);

                    if (!response.ok) {
                        throw new Error(`Failed to fetch Instruments: ${response.status}`);
                    }

                    const data: StoreInstrument[] | null = await response.json();

                    if (data !== null && data !== undefined) {
                        setStoreInstruments(data);
                        console.log("fetchしたスタジオ機材データの中身:", data);
                    } else {
                        console.log("No data returned from API");
                    }
                } catch (error: unknown) {
                    console.log(error instanceof Error ? error.message : "Unknown error");
                }
            };
            fetchStoreInstruments();
        }
    }, [storeId]);

    // カテゴリごとにグループ化
    const instrumentsByCategory = useMemo(() => groupInstrumentsByCategory(roomInstruments), [roomInstruments]);

    // チェックボックス変更時のハンドラー
    const handleCheckboxChange = (instrumentId: string) => {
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
    const handleIncrement = (instrument: StoreInstrument) => {
        setSelectedInstruments((prev) => {
            const current = prev[instrument.id];
            if (current && current.checked) {
                const newQty = current.quantity + 1;
                if (newQty > instrument.stockQuantity - instrument.inUseCount) {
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
    const handleDecrement = (instrument: StoreInstrument) => {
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
    const handleQuantityChange = (e: ChangeEvent<HTMLInputElement>, instrument: StoreInstrument) => {
        const value = Number(e.target.value);
        if (isNaN(value)) return;

        if (value < 1) {
            alert("貸出数は1以下にできません");
            return;
        }

        if (value > instrument.stockQuantity - instrument.inUseCount) {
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
                const instrument = roomInstruments.find((inst) => inst.id === id);
                return instrument ? sum + instrument.rentalFee * selection.quantity : sum;
            }, 0);
    }, [selectedInstruments, roomInstruments]);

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
        const updatedOptions: ReservationOption[] = Object.entries(selectedInstruments)
            .filter(([, selection]) => selection.checked)
            .map(([id, selection]) => {
                const instrument = roomInstruments.find((inst) => inst.id === id);
                return instrument
                    ? {
                          name: instrument.equipmentName,
                          rentalFee: instrument.rentalFee * selection.quantity,
                          count: selection.quantity,
                      }
                    : null;
            })
            .filter((option): option is ReservationOption => option !== null);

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

    return (
        <>
            <h2 className="text-base font-bold mb-3 lg:text-lg">オプション機材</h2>
            {Object.keys(instrumentsByCategory).map((category) => (
                <details key={category} className="js-details">
                    <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">
                        {category}
                    </summary>
                    {instrumentsByCategory[category].map((instrument: StoreInstrument) => {
                        const selection = selectedInstruments[instrument.id] || { checked: false, quantity: 0 };
                        const isDisabled = instrument.stockQuantity - instrument.inUseCount <= 0;

                        return (
                            <div key={instrument.id} className={`flex justify-between py-[7px] px-[14px] gap-y-2 items-center border border-lightGray4 ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}>
                                <label className="pl-8 flex items-center cursor-pointer" htmlFor={instrument.id}>
                                    {/* チェックボックスと機材名 */}
                                    <div>
                                        <input type="checkbox" id={instrument.id} checked={selection.checked} onChange={() => handleCheckboxChange(instrument.id)} className="option-checkbox-input h-4 w-4" disabled={isDisabled} />
                                        <p className="option-checkbox-icon relative"></p>
                                    </div>
                                    <div>
                                        <span className="relative">{instrument.equipmentName}</span>
                                        <div className="flex items-center gap-1 text-xs lg:hidden">
                                            <span className="text-sm ">¥{instrument.rentalFee} </span>
                                            <span className="font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </label>

                                <div className="flex lg:gap-x-[57px]">
                                    {/* チェックされている場合のみ数量と料金を表示 */}
                                    {selection.checked && !isDisabled && (
                                        <div className="flex items-center gap-2 lg:gap-5">
                                            {/* マイナスボタン */}
                                            <button
                                                type="button"
                                                onClick={() => handleDecrement(instrument)}
                                                className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[14px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 lg:before:w-[16px] lg:before:h-[2px] lg:before:w-[12px] lg:before:h-[2px]"
                                            ></button>

                                            {/* 数量入力 */}
                                            <input type="number" value={selection.quantity} onChange={(e) => handleQuantityChange(e, instrument)} min={1} max={instrument.stockQuantity - instrument.inUseCount} disabled={!selection.checked} className="w-10 h-6 text-center border border-darkGray5 rounded focus:outline-none appearance-none" />

                                            {/* プラスボタン */}
                                            <button
                                                type="button"
                                                onClick={() => handleIncrement(instrument)}
                                                className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2"
                                            ></button>
                                        </div>
                                    )}

                                    {/* 料金表示 */}
                                    <div className="hidden items-center gap-1 flex-shrink-0 lg:flex">
                                        <span className="text-xs">
                                            <span className="text-sm ">¥{instrument.rentalFee} </span>
                                            <span className="font-semibold">/1時間</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </details>
            ))}
            <div className="mt-[60px] lg:mt-[80px]">
                <h2 className="text-[18px] font-semibold">金額</h2>
                <div className="p-2 mt-[14px] bg-lightGray4 rounded lg:mt-[24px]">
                    <div className="flex flex-col p-[14px] gap-y-4 bg-white rounded">
                        <ResultRecordCommon
                            label="利用日時"
                            value={`${getMonth(reservationData.selectedDate)}/${getDate(reservationData.selectedDate)} (${getWeekday(reservationData.selectedDate)}) ${reservationData.startTimeOnly && reservationData.startTimeOnly !== "--:--" && reservationData.startTimeOnly} 〜 ${reservationData.endTimeOnly && reservationData.endTimeOnly !== "--:--" && reservationData.endTimeOnly}`}
                        />
                        <ResultRecordCommon label="スタジオ料金" value={`¥${reservationData.baseTotalAmount.toString()}`} />
                        <ResultRecordOptionItemOptionsPage value={`¥${optionTotalAmount}`} selectedInstruments={selectedInstruments} roomInstruments={roomInstruments} />
                        <ResultRecordCommon label="税別" value={`¥${amountExcludingTax}`} />
                        <ResultRecordCommon label="消費税" value={`¥${consumptionTaxAmount}`} />
                        <ResultRecordCommon label="合計金額" value={`¥${resultAmount}`} />
                    </div>
                </div>
            </div>
        </>
    );
};
