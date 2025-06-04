import React, { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { CardNumberElement, CardExpiryElement, CardCvcElement } from "@stripe/react-stripe-js";
import type { StripeCardNumberElementChangeEvent, StripeCardExpiryElementChangeEvent, StripeCardCvcElementChangeEvent } from "@stripe/stripe-js";
import { PaymentMethod } from "@/constants/paymentMethod";

type Props = {
    paymentMethod: PaymentMethod;
    setCardComplete: Dispatch<SetStateAction<boolean>>;
    cardholderName: string;
    setCardholderName: Dispatch<SetStateAction<string>>;
    setCardholderValid: Dispatch<SetStateAction<boolean>>;
};

export const NewCreditCardForm = ({ setCardComplete, paymentMethod, cardholderName, setCardholderName, setCardholderValid }: Props) => {
    const [error, setError] = useState<string | null>(null);
    const [holderError, setHolderError] = useState<string | null>(null);
    const completionRef = useRef({
        numberComplete: false,
        expiryComplete: false,
        cvcComplete: false,
    });

    useEffect(() => {
        completionRef.current = {
            numberComplete: false,
            expiryComplete: false,
            cvcComplete: false,
        };

        setCardComplete(false);
        setCardholderName("");
    }, [paymentMethod]);

    const handleChange = (field: "numberComplete" | "expiryComplete" | "cvcComplete") => (e: StripeCardNumberElementChangeEvent | StripeCardExpiryElementChangeEvent | StripeCardCvcElementChangeEvent) => {
        completionRef.current[field] = e.complete;

        const allComplete = completionRef.current.numberComplete && completionRef.current.expiryComplete && completionRef.current.cvcComplete && !e.error;

        setCardComplete(allComplete);
        setError(e.error?.message ?? null);
    };

    const validateHolder = (value: string) => {
        if (!value.trim()) {
            setHolderError("名義人を入力してください");
            setCardholderValid(false);
        } else if (!/^[A-Za-z ]+$/.test(value.trim())) {
            setHolderError("半角英字とスペースのみで入力してください");
            setCardholderValid(false);
        } else {
            setHolderError(null);
            setCardholderValid(true);
        }
    };

    const elementOptions = {
        style: {
            base: {
                fontSize: "16px",
                color: "black",
                "::placeholder": { color: "lightGray2" },
            },
            invalid: { color: "inherit" },
        },
    };

    const wrapperClass = "stripe-input border border-darkGray5 rounded p-2";

    return (
        <div className="flex flex-col gap-4">
            {/* カード番号 */}
            <label className="block">
                <span className="text-sm font-semibold">カード番号</span>
                <div className={wrapperClass}>
                    <CardNumberElement options={{ placeholder: "1234 1234 1234 1234", ...elementOptions }} onChange={handleChange("numberComplete")} />
                </div>
            </label>

            {/* 有効期限 */}
            <label className="block">
                <span className="text-sm font-semibold">有効期限</span>
                <div className={wrapperClass}>
                    <CardExpiryElement options={{ placeholder: "MM / YY", ...elementOptions }} onChange={handleChange("expiryComplete")} />
                </div>
            </label>

            {/* 名義人 */}
            <label className="block">
                <span className="text-sm font-semibold">名義人（半角英字とスペースのみ）</span>
                <div className={wrapperClass}>
                    <input
                        type="text"
                        placeholder="例）TARO YAMADA"
                        value={cardholderName}
                        onChange={(e) => {
                            setCardholderName(e.target.value);
                            validateHolder(e.target.value);
                        }}
                        onBlur={(e) => validateHolder(e.target.value)}
                        className="w-full bg-transparent focus:outline-none"
                    />
                </div>
            </label>

            {/* CVC */}
            <label className="block">
                <span className="text-sm font-semibold">CVC</span>
                <div className={wrapperClass}>
                    <CardCvcElement options={{ placeholder: "CVC", ...elementOptions }} onChange={handleChange("cvcComplete")} />
                </div>
            </label>

            {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
            {holderError && <p className="text-red-600 text-sm mt-1">{holderError}</p>}
        </div>
    );
};
