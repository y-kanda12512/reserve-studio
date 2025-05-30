import React, { useState } from "react";

type NewCreditCardFormProps = {
    selectedYear: number;
    handleYearChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    newCreditCardNumber: string;
    setNewCreditCardNumber: React.Dispatch<React.SetStateAction<string>>;
    newCreditCardExpiryMonth: number;
    setNewCreditCardExpiryMonth: React.Dispatch<React.SetStateAction<number>>;
    newCreditCardExpiryUserName: string;
    setNewCreditCardExpiryUserName: React.Dispatch<React.SetStateAction<string>>;
    newCreditCardCvcCode: string;
    setNewCreditCardCvcCode: React.Dispatch<React.SetStateAction<string>>;
};

export const NewCreditCardForm: React.FC<NewCreditCardFormProps> = ({ selectedYear, handleYearChange, newCreditCardNumber, setNewCreditCardNumber, newCreditCardExpiryMonth, setNewCreditCardExpiryMonth, newCreditCardExpiryUserName, setNewCreditCardExpiryUserName, newCreditCardCvcCode, setNewCreditCardCvcCode }) => {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;

    // 現在の年から99年後までの配列（合計100年分）
    const years = Array.from({ length: 100 }, (_, index) => currentYear + index);
    // 選択中の年が現在の年の場合、現在の月以降のみ表示する
    const months = selectedYear === currentYear ? Array.from({ length: 13 - currentMonth }, (_, index) => currentMonth + index) : Array.from({ length: 12 }, (_, index) => index + 1);

    // エラーメッセージの状態
    const [cardNumberError, setCardNumberError] = useState<string>("");
    const [expiryMonthError, setExpiryMonthError] = useState<string>("");
    const [cardholderError, setCardholderError] = useState<string>("");
    const [cvcCodecError, setCvcCodecError] = useState<string>("");

    // カード番号のバリデーション：16桁であること
    const validateCardNumber = () => {
        const trimmed = newCreditCardNumber.trim();
        if (!/^\d+$/.test(trimmed)) {
            setCardNumberError("カード番号は数字のみで入力してください");
        } else if (trimmed.length !== 16) {
            setCardNumberError("カード番号は16桁でなければなりません");
        } else {
            setCardNumberError("");
        }
    };

    // 有効月のバリデーション：0以外（選択されている）かどうか
    const validateExpiryMonth = () => {
        if (newCreditCardExpiryMonth <= 0) {
            setExpiryMonthError("有効月を選択してください");
        } else {
            setExpiryMonthError("");
        }
    };

    // カード名義のバリデーション：空欄でないこと
    const validateCardholder = () => {
        if (newCreditCardExpiryUserName.trim() === "") {
            setCardholderError("カード名義は必須です");
        } else {
            setCardholderError("");
        }
    };

    // CVC番号が有効であること
    const validateCvcCode = () => {
        if (!/^\d{3,4}$/.test(newCreditCardCvcCode.trim())) {
            setCvcCodecError("CVCは3桁または4桁の数字で入力してください");
        } else {
            setCvcCodecError("");
        }
    };

    return (
        <div className="flex flex-col gap-y-[14px] lg:gap-y-0">
            {/* カード番号 */}
            <div className="flex flex-col lg:flex-row">
                <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">カード番号</div>
                <div className="w-full text-[14px] leading-[1.5] mt-2 lg:mt-0 lg:px-3 lg:py-3 lg:border-t lg:border-b lg:border-lightGray4 lg:border-r lg:font-semibold">
                    <div className="credit-register-body">
                        <input type="number" className="account-info__text-input w-full border border-lightGray3 p-2 rounded" placeholder="例） 1234567890123456" value={newCreditCardNumber} onChange={(e) => setNewCreditCardNumber(e.target.value)} onBlur={validateCardNumber} />
                        {cardNumberError && <p className="text-red-600">{cardNumberError}</p>}
                        <p className="credit-register-body__text mt-2 text-[13px] text-darkGray7">クレジットカードに記載されているカード番号を入力してください（ハイフン等は省く）</p>
                    </div>
                </div>
            </div>

            {/* カード有効期限 */}
            <div className="flex flex-col lg:flex-row">
                <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">カード有効期限</div>
                <div className="w-full mt-2 grid items-center justify-items-start lg:mt-0 lg:px-3 lg:py-3 lg:border-t lg:border-b lg:border-lightGray4 lg:border-r">
                    <div className="credit-register-body">
                        <div className="flex gap-x-6">
                            {/* 有効年 */}
                            <div className="flex items-center gap-x-2">
                                <div className="relative before:content-[''] before:absolute before:w-[11px] before:h-[16px] before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                                    <select title="有効年" name="year" id="year" className="pt-[7px] pr-[34px] pb-[7px] pl-[14px] rounded border border-lightGray3 bg-white appearance-none" onChange={handleYearChange} value={selectedYear}>
                                        {years.map((year) => (
                                            <option key={year} value={year}>
                                                {year}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <span>年</span>
                            </div>
                            {/* 有効月 */}
                            <div className="flex items-center gap-x-2">
                                <div className="relative before:content-[''] before:absolute before:w-[11px] before:h-[16px] before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                                    <select title="有効月" name="month" id="month" className="pt-[7px] pr-[34px] pb-[7px] pl-[14px] rounded border borderlightGray3 bg-white appearance-none" value={newCreditCardExpiryMonth || ""} onChange={(e) => setNewCreditCardExpiryMonth(Number(e.target.value))} onBlur={validateExpiryMonth}>
                                        <option value="">--</option>
                                        {months.map((month) => (
                                            <option key={month} value={month}>
                                                {month.toString().padStart(2, "0")}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <span>月</span>
                            </div>
                        </div>
                        {expiryMonthError && <p className="text-red-600">{expiryMonthError}</p>}
                        <p className="credit-register-body__text">クレジットカードに記載されている有効期限を入力してください</p>
                    </div>
                </div>
            </div>

            {/* カード名義 */}
            <div className="flex flex-col lg:flex-row">
                <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">カード名義</div>
                <div className="w-full text-[14px] grid items-center justify-items-start leading-[1.5] mt-2 lg:mt-0 lg:px-3 lg:py-3 lg:border-t lg:border-b lg:border-lightGray4 lg:border-r lg:font-semibold">
                    <div className="w-full">
                        <input type="text" className="account-info__text-input w-full border border-lightGray3 p-2 rounded" placeholder="例） TRY OUT" value={newCreditCardExpiryUserName} onChange={(e) => setNewCreditCardExpiryUserName(e.target.value)} onBlur={validateCardholder} />
                        {cardholderError && <p className="text-red-600">{cardholderError}</p>}
                    </div>
                </div>
            </div>

            {/* CVS */}
            <div className="flex flex-col lg:flex-row">
                <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">CVC</div>
                <div className="w-full text-[14px] grid items-center justify-items-start leading-[1.5] mt-2 lg:mt-0 lg:px-3 lg:py-3 lg:border-t lg:border-b lg:border-lightGray4 lg:border-r lg:font-semibold">
                    <div className="w-full">
                        <input type="number" className="account-info__text-input w-full max-w-[150px] border border-lightGray3 p-2 rounded" placeholder="例） 000" value={newCreditCardCvcCode} onChange={(e) => setNewCreditCardCvcCode(e.target.value)} onBlur={validateCvcCode} />
                        {cvcCodecError && <p className="text-red-600">{cvcCodecError}</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};
