"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, ChangeEvent, useMemo } from "react";
import { StudioInstrument } from "../types/studioInstrument";
import { groupInstrumentsByCategory } from "../utils/optionFunctions";
import { Option } from "@/features/reservation/options/types/option";
import { useReservation } from "../../contexts/ReservationContext";
import { consumptionTax } from "@/app/constants/taxRate";

type InstrumentSelection = {
    checked: boolean;
    quantity: number;
};

export const ReservationOptionsList = () => {
    const { reservationData, setReservationData } = useReservation();
    const { studioId } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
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
                } catch (error) {
                    setError(error instanceof Error ? error.message : "Unknown error");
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
                return { ...prev, [instrumentId]: { checked: true, quantity: 1 } };
            } else {
                // すでにチェック済みならチェックを外し、状態をクリア
                return { ...prev, [instrumentId]: { checked: false, quantity: 0 } };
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
                return { ...prev, [instrument.id]: { ...current, quantity: newQty } };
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
                return { ...prev, [instrument.id]: { ...current, quantity: current.quantity - 1 } };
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
            const current = prev[instrument.id] || { checked: false, quantity: 0 };
            return { ...prev, [instrument.id]: { ...current, quantity: value, checked: true } };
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
    if (error) return <p>Error: {error}</p>;

    return (
        <>
            {Object.keys(instrumentsByCategory).map((category) => (
                <details key={category} className="js-details">
                    <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">{category}</summary>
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
                                            className="h-4 w-4 text-blue-600 border-gray-300 rounded"
                                            disabled={isDisabled} // 貸出不可の場合は押せない
                                        />
                                        <span>{instrument.name}</span>
                                    </div>

                                    {/* チェックされている場合のみ数量と料金を表示 */}
                                    {selection.checked && !isDisabled && (
                                        <div className="flex items-center space-x-2 ml-4">
                                            {/* マイナスボタン */}
                                            <button type="button" onClick={() => handleDecrement(instrument)} className="w-8 h-8 flex items-center justify-center bg-gray-200 text-gray-600 rounded hover:bg-gray-300">
                                                -
                                            </button>

                                            {/* 数量入力 */}
                                            <input type="number" value={selection.quantity} onChange={(e) => handleQuantityChange(e, instrument)} min={1} max={instrument.availableForLoan} disabled={!selection.checked} className="w-12 text-center border border-gray-300 rounded focus:outline-none appearance-none" />

                                            {/* プラスボタン */}
                                            <button type="button" onClick={() => handleIncrement(instrument)} className="w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded hover:bg-blue-600">
                                                +
                                            </button>
                                        </div>
                                    )}

                                    {/* 料金表示 */}
                                    <div className="text-gray-700 ml-2">¥{instrument.pricePerHour}/1時間</div>
                                </div>
                            );
                        })}
                    </div>
                </details>
            ))}

            {/* 選択されたオプション機材の情報を表示 */}
            <div className="mt-6 p-4 border-t border-gray-300">
                <h2 className="text-lg font-semibold mb-2">選択されたオプション機材</h2>
                <div className="mt-4 font-bold text-right">スタジオ合計金額: {reservationData.baseTotalAmount}</div>
                <div className="mt-4 font-bold text-right">オプション料金: ¥{optionTotalAmount}</div>
                {Object.entries(selectedInstruments)
                    .filter(([, selection]) => selection.checked)
                    .map(([id, selection]) => {
                        const instrument = studioInstrument.find((inst) => inst.id === Number(id));
                        if (!instrument) return null;
                        return (
                            <div key={id} className="flex justify-between items-center border-b border-gray-200 py-2">
                                <div className="text-gray-800">{instrument.name}</div>
                                <div className="text-gray-600">数量: {selection.quantity}</div>
                                <div className="text-gray-600">料金: ¥{instrument.pricePerHour * selection.quantity}</div>
                            </div>
                        );
                    })}
                <div className="mt-4 font-bold text-right">税別: ¥{amountExcludingTax}</div>
                <div className="mt-4 font-bold text-right">消費税: ¥{consumptionTaxAmount}</div>
                <div className="mt-4 font-bold text-right">合計金額: ¥{resultAmount}</div>
            </div>
        </>
    );
};
