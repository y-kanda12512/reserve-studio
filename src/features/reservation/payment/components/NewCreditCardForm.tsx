import React, { useState } from "react";

type NewCreditCardFormProps = {
    selectedYear: number;
    handleYearChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    newCreditCardNumber: string;
    setNewCreditCardNumber: (value: string) => void;
    newCreditCardExpiryMonth: number;
    setNewCreditCardExpiryMonth: (value: number) => void;
    newCreditCardExpiryUserName: string;
    setNewCreditCardExpiryUserName: (value: string) => void;
};

const NewCreditCardForm: React.FC<NewCreditCardFormProps> = ({ selectedYear, handleYearChange, newCreditCardNumber, setNewCreditCardNumber, newCreditCardExpiryMonth, setNewCreditCardExpiryMonth, newCreditCardExpiryUserName, setNewCreditCardExpiryUserName }) => {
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

    return (
        <div className="account-info__table">
            {/* カード番号 */}
            <div className="account-info__record">
                <div className="account-info__table-head account-info__table-head-center">カード番号</div>
                <div className="account-info__table-body">
                    <div className="credit-register-body">
                        <input type="text" className="account-info__text-input" placeholder="例） 1234567890123456" value={newCreditCardNumber} onChange={(e) => setNewCreditCardNumber(e.target.value)} onBlur={validateCardNumber} />
                        {cardNumberError && <p className="error-message">{cardNumberError}</p>}
                        <p className="credit-register-body__text">クレジットカードに記載されているカード番号を入力してください（ハイフン等は省く）</p>
                    </div>
                </div>
            </div>

            {/* カード有効期限 */}
            <div className="account-info__record">
                <div className="account-info__table-head account-info__table-head-center">カード有効期限</div>
                <div className="account-info__table-body">
                    <div className="credit-register-body">
                        <div className="credit-register-body__selects">
                            {/* 有効年 */}
                            <div className="credit-register-body__select-container">
                                <div className="credit-register-body__select-wrap">
                                    <select title="有効年" name="year" id="year" className="credit-register-body__select" onChange={handleYearChange} value={selectedYear}>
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
                            <div className="credit-register-body__select-container">
                                <div className="credit-register-body__select-wrap">
                                    <select title="有効月" name="month" id="month" className="credit-register-body__select" value={newCreditCardExpiryMonth || ""} onChange={(e) => setNewCreditCardExpiryMonth(Number(e.target.value))} onBlur={validateExpiryMonth}>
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
                        {expiryMonthError && <p className="error-message">{expiryMonthError}</p>}
                        <p className="credit-register-body__text">クレジットカードに記載されている有効期限を入力してください</p>
                    </div>
                </div>
            </div>

            {/* カード名義 */}
            <div className="account-info__record">
                <div className="account-info__table-head account-info__table-head-center">カード名義</div>
                <div className="account-info__table-body">
                    <div className="credit-register-body">
                        <input type="text" className="account-info__text-input" placeholder="例） TRY OUT" value={newCreditCardExpiryUserName} onChange={(e) => setNewCreditCardExpiryUserName(e.target.value)} onBlur={validateCardholder} />
                        {cardholderError && <p className="error-message">{cardholderError}</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewCreditCardForm;
