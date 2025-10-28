"use client";

import { useEffect, useState, ChangeEvent, useMemo, useCallback } from "react";
import { useReservationContext } from "../../contexts/ReservationContext";
import { groupEquipmentsByCategory } from "../utils/optionFunctions";
import { ReservationOption } from "@/features/reservation/common/options/types/reservationOption";
import { EquipmentSelection } from "@/features/reservation/common/options/types/equipmentSelection";
import { ResultList } from "../../components/ResultList";
import { StoreEquipment } from "@/features/entries/equipment/types";
import { toast } from "react-toastify";

type Props = {
    equipments: StoreEquipment[];
};

export const ReservationOptionsList = ({ equipments }: Props) => {
    const { reservationData, setReservationData } = useReservationContext();
    const [selectedEquipments, setSelectedEquipments] = useState<Record<string, EquipmentSelection>>({});
    const [touched, setTouched] = useState(false);

    // カテゴリごとにグループ化
    const equipmentsByCategory = useMemo(() => groupEquipmentsByCategory(equipments), [equipments]);

    // チェックボックス変更時のハンドラー
    const handleCheckboxChange = useCallback((equipmentId: string) => {
        setTouched(true);
        setSelectedEquipments((prev) => {
            const current = prev[equipmentId];
            // チェックが入っていなければチェックを入れ、数量は1に初期化
            if (!current || !current.checked) {
                return {
                    ...prev,
                    [equipmentId]: { checked: true, quantity: 1 },
                };
            } else {
                // すでにチェック済みならチェックを外し、状態をクリア
                return {
                    ...prev,
                    [equipmentId]: { checked: false, quantity: 0 },
                };
            }
        });
    }, []);

    // 数量を増やす
    const handleIncrement = useCallback((equipment: StoreEquipment) => {
        setTouched(true);
        setSelectedEquipments((prev) => {
            const current = prev[equipment.id];
            if (current && current.checked) {
                const newQty = current.quantity + 1;
                if (newQty > equipment.stockQuantity - equipment.inUseCount) {
                    toast.info("貸出可能数に到達しました");
                    return prev;
                }
                return {
                    ...prev,
                    [equipment.id]: { ...current, quantity: newQty },
                };
            }
            return prev;
        });
    }, []);

    // 数量を減らす
    const handleDecrement = useCallback((equipment: StoreEquipment) => {
        setTouched(true);
        setSelectedEquipments((prev) => {
            const current = prev[equipment.id];
            if (current && current.checked) {
                if (current.quantity === 1) {
                    toast.info("貸出数は1以下にできません");
                    return prev;
                }
                return {
                    ...prev,
                    [equipment.id]: {
                        ...current,
                        quantity: current.quantity - 1,
                    },
                };
            }
            return prev;
        });
    }, []);

    // 数量入力の直接編集
    const handleQuantityChange = useCallback((e: ChangeEvent<HTMLInputElement>, equipment: StoreEquipment) => {
        setTouched(true);
        const value = Number(e.target.value);
        if (isNaN(value)) return;

        if (value < 1) {
            toast.info("貸出数は1以下にできません");
            return;
        }

        if (value > equipment.stockQuantity - equipment.inUseCount) {
            toast.info("貸出可能数に到達しました");
            return;
        }

        // 条件に合致していれば、状態を更新
        setSelectedEquipments((prev) => {
            const current = prev[equipment.id] || {
                checked: false,
                quantity: 0,
            };
            return {
                ...prev,
                [equipment.id]: { ...current, quantity: value, checked: true },
            };
        });
    }, []);

    // オプション機材合計金額を計算
    const equipmentRentalAmount = useMemo(() => {
        return Object.entries(selectedEquipments)
            .filter(([, selection]) => selection.checked)
            .reduce((sum, [id, selection]) => {
                const equipment = equipments.find((inst) => inst.id === id);
                return equipment ? sum + equipment.rentalFee * selection.quantity : sum;
            }, 0);
    }, [selectedEquipments, equipments]);

    // スタジオ料金 + オプション料金
    const totalAmount = useMemo(() => {
        return reservationData.rentalAmount + equipmentRentalAmount;
    }, [equipmentRentalAmount, reservationData.rentalAmount]);

    useEffect(() => {
        if (!touched) return;

        const updatedOptions: ReservationOption[] = Object.entries(selectedEquipments)
            .filter(([, selection]) => selection.checked)
            .map(([id, selection]) => {
                const equipment = equipments.find((equipment) => equipment.id === id);
                return equipment
                    ? {
                          id: equipment.id,
                          name: equipment.equipmentName,
                          rentalFee: equipment.rentalFee * selection.quantity,
                          count: selection.quantity,
                      }
                    : null;
            })
            .filter((option): option is ReservationOption => option !== null);

        setReservationData({
            options: updatedOptions,
            equipmentRentalAmount: equipmentRentalAmount,
            totalAmount: totalAmount,
        });
    }, [selectedEquipments, equipmentRentalAmount, totalAmount, equipments]);

    return (
        <>
            <h2 className="text-base font-bold mb-3 lg:text-lg">オプション機材</h2>
            {Object.keys(equipmentsByCategory).map((category) => (
                <details key={category} className="js-details">
                    <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative cursor-pointer before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">
                        {category}
                    </summary>
                    {equipmentsByCategory[category].map((equipment: StoreEquipment) => {
                        const selection = selectedEquipments[equipment.id] || { checked: false, quantity: 0 };
                        const isDisabled = equipment.stockQuantity - equipment.inUseCount <= 0;

                        return (
                            <div key={equipment.id} className={`flex justify-between py-[7px] px-[14px] gap-y-2 items-center border border-lightGray4 ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}>
                                <label htmlFor={equipment.id} className="flex items-start gap-2 cursor-pointer select-none">
                                    <input id={equipment.id} type="checkbox" checked={selection.checked} onChange={() => handleCheckboxChange(equipment.id)} disabled={isDisabled} className="peer sr-only" />
                                    <span aria-hidden className="h-6 w-6 shrink-0 bg-[url('/common/checkboxUnchecked.png')] bg-contain bg-center peer-checked:bg-[url('/common/checkboxChecked.png')]" />
                                    <div>
                                        <span className="relative">{equipment.equipmentName}</span>
                                        <div className="flex items-center gap-1 text-xs lg:hidden">
                                            <span className="text-sm">¥{equipment.rentalFee.toLocaleString()}</span>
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
                                                onClick={() => handleDecrement(equipment)}
                                                className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[14px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 lg:before:w-[16px] lg:before:h-[2px] lg:before:w-[12px] lg:before:h-[2px]"
                                            ></button>

                                            {/* 数量入力 */}
                                            <input type="number" value={selection.quantity} onChange={(e) => handleQuantityChange(e, equipment)} min={1} max={equipment.stockQuantity - equipment.inUseCount} disabled={!selection.checked} className="w-10 h-6 text-center border border-darkGray5 rounded focus:outline-none appearance-none" />

                                            {/* プラスボタン */}
                                            <button
                                                type="button"
                                                onClick={() => handleIncrement(equipment)}
                                                className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2"
                                            ></button>
                                        </div>
                                    )}

                                    {/* 料金表示 */}
                                    <div className="hidden items-center gap-1 flex-shrink-0 lg:flex">
                                        <span className="text-xs">
                                            <span className="text-sm ">¥{equipment.rentalFee} </span>
                                            <span className="font-semibold">/1時間</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </details>
            ))}
            <ResultList />
        </>
    );
};
